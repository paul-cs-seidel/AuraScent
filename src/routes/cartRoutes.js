const { Router } = require('express');
const { db, cleanupReservierungen, verfuegbarerBestand, verfuegbarerBestandFuerSession } = require('../database');

const router = Router();

// Helper: Session speichern, dann antworten
function saveAndRespond(req, res, data) {
    req.session.save(() => res.json(data));
}

/** Session-ID für Reservierungen (stabile ID aus express-session) */
function getSessionId(req) {
    return req.sessionID;
}

/** Reservierung für diese Session + Variante aktualisieren */
function updateReservierung(sessionId, varianteId, menge) {
    if (menge <= 0) {
        db.prepare('DELETE FROM reservierungen WHERE session_id = ? AND variante_id = ?')
          .run(sessionId, varianteId);
        return;
    }
    const existing = db.prepare('SELECT id FROM reservierungen WHERE session_id = ? AND variante_id = ?')
        .get(sessionId, varianteId);
    if (existing) {
        db.prepare('UPDATE reservierungen SET menge = ?, erstellt_am = ? WHERE id = ?')
          .run(menge, new Date().toISOString(), existing.id);
    } else {
        db.prepare('INSERT INTO reservierungen (session_id, variante_id, menge, erstellt_am) VALUES (?,?,?,?)')
          .run(sessionId, varianteId, menge, new Date().toISOString());
    }
}

/** Alle Reservierungen dieser Session löschen */
function loescheSessionReservierungen(sessionId) {
    db.prepare('DELETE FROM reservierungen WHERE session_id = ?').run(sessionId);
}

// Warenkorb anzeigen (mit vollen Varianten-Details + verfügbarer Bestand)
router.get('/', (req, res) => {
    cleanupReservierungen();

    const wk = req.session.warenkorb || [];
    const sessionId = getSessionId(req);

    // Abgelaufene Reservierungen könnten Warenkorb-Items ungültig machen → aufräumen
    syncWarenkorbMitReservierungen(req);

    if (!wk.length) return res.json([]);

    const ids = wk.map(item => item.variante_id);
    const placeholders = ids.map(() => '?').join(',');

    const varianten = db.prepare(`
        SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
               ak.konzentration, ak.bild_url, ak.bild_url as artikel_bild_url, ak.artikel_id,
               a.name as artikel_name, a.marke
        FROM artikel_varianten v
        JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
        JOIN artikel a ON a.id = ak.artikel_id
        WHERE v.id IN (${placeholders})
    `).all(...ids);

    const variantenMap = new Map(varianten.map(v => [v.id, v]));

    // Alle benötigten Geschwister auf einmal laden
    const konzIds = [...new Set(varianten.map(v => v.konzentration_id))];
    let geschwisterMap = new Map();
    if (konzIds.length) {
        const kPlaceholders = konzIds.map(() => '?').join(',');
        const alleSchwester = db.prepare(
            `SELECT id, ml, konzentration_id FROM artikel_varianten WHERE konzentration_id IN (${kPlaceholders})`
        ).all(...konzIds);
        for (const g of alleSchwester) {
            if (!geschwisterMap.has(g.konzentration_id)) geschwisterMap.set(g.konzentration_id, []);
            geschwisterMap.get(g.konzentration_id).push({ id: g.id, ml: g.ml });
        }
    }

    const result = wk.map(item => {
        const v = variantenMap.get(item.variante_id);
        if (!v) return null;
        const verfuegbar = verfuegbarerBestandFuerSession(item.variante_id, sessionId);
        return { ...v, menge: item.menge, verfuegbar, geschwister: geschwisterMap.get(v.konzentration_id) || [] };
    }).filter(Boolean);

    res.json(result);
});

// Artikel hinzufügen (per variante_id) — mit Reservierung
router.post('/', (req, res) => {
    cleanupReservierungen();

    const { variante_id, menge } = req.body;
    if (!Number.isInteger(variante_id) || variante_id < 1)
        return res.status(400).json({ fehler: 'variante_id erforderlich' });

    const variante = db.prepare('SELECT * FROM artikel_varianten WHERE id = ?').get(variante_id);
    if (!variante) return res.status(404).json({ fehler: 'Variante nicht gefunden' });

    const sessionId = getSessionId(req);
    const verfuegbar = verfuegbarerBestandFuerSession(variante_id, sessionId);

    if (verfuegbar <= 0)
        return res.status(409).json({ fehler: 'Artikel momentan nicht verfügbar.' });

    const wk = req.session.warenkorb || [];
    const ex = wk.find(i => i.variante_id === variante_id);
    const aktuellImWk = ex ? ex.menge : 0;

    const parsedMenge = parseInt(menge);
    const gewuenscht = Number.isInteger(parsedMenge) ? Math.max(1, parsedMenge) : 1;
    const neueMenge = Math.min(aktuellImWk + gewuenscht, verfuegbar);

    if (neueMenge <= aktuellImWk)
        return res.status(409).json({ fehler: `Nur noch ${verfuegbar} Stück verfügbar.` });

    if (ex) {
        ex.menge = neueMenge;
    } else {
        wk.push({ variante_id, menge: neueMenge - aktuellImWk });
    }
    req.session.warenkorb = wk;

    // Reservierung setzen
    updateReservierung(sessionId, variante_id, neueMenge);

    saveAndRespond(req, res, { erfolg: true, menge: neueMenge, verfuegbar });
});

// Menge ändern — mit Bestandsprüfung
router.patch('/', (req, res) => {
    cleanupReservierungen();

    const { variante_id, delta } = req.body;
    if (!Number.isInteger(variante_id) || !Number.isInteger(delta) || Math.abs(delta) > 10)
        return res.status(400).json({ fehler: 'Ungültige Parameter' });

    const wk = req.session.warenkorb || [];
    const item = wk.find(i => i.variante_id === variante_id);
    if (!item) return saveAndRespond(req, res, { erfolg: true });

    const sessionId = getSessionId(req);

    if (delta > 0) {
        const verfuegbar = verfuegbarerBestandFuerSession(variante_id, sessionId);
        const neueMenge = Math.min(item.menge + delta, verfuegbar);
        if (neueMenge <= item.menge)
            return res.status(409).json({ fehler: `Maximale Menge erreicht (${verfuegbar} verfügbar).` });
        item.menge = neueMenge;
    } else {
        item.menge = Math.max(1, item.menge + delta);
    }

    req.session.warenkorb = wk;
    updateReservierung(sessionId, variante_id, item.menge);
    saveAndRespond(req, res, { erfolg: true });
});

// Variante tauschen (ml wechseln) — mit Reservierung
router.put('/variante', (req, res) => {
    cleanupReservierungen();

    const { variante_id, neue_variante_id } = req.body;
    if (!variante_id || !neue_variante_id)
        return res.status(400).json({ fehler: 'variante_id und neue_variante_id erforderlich' });

    const neueVariante = db.prepare('SELECT id FROM artikel_varianten WHERE id = ?').get(neue_variante_id);
    if (!neueVariante) return res.status(404).json({ fehler: 'Neue Variante nicht gefunden' });

    const sessionId = getSessionId(req);
    const wk = req.session.warenkorb || [];
    const item = wk.find(i => i.variante_id === variante_id);
    const existing = wk.find(i => i.variante_id === neue_variante_id);

    if (item && existing && item !== existing) {
        const verfuegbar = verfuegbarerBestandFuerSession(neue_variante_id, sessionId);
        const neueMenge = Math.min(existing.menge + item.menge, verfuegbar);
        existing.menge = neueMenge;
        req.session.warenkorb = wk.filter(i => i.variante_id !== variante_id);
        // Alte Reservierung löschen, neue aktualisieren
        updateReservierung(sessionId, variante_id, 0);
        updateReservierung(sessionId, neue_variante_id, neueMenge);
    } else if (item) {
        const verfuegbar = verfuegbarerBestandFuerSession(neue_variante_id, sessionId);
        const neueMenge = Math.min(item.menge, verfuegbar);
        if (neueMenge <= 0)
            return res.status(409).json({ fehler: 'Neue Variante nicht verfügbar.' });
        // Alte Reservierung löschen
        updateReservierung(sessionId, variante_id, 0);
        item.variante_id = neue_variante_id;
        item.menge = neueMenge;
        req.session.warenkorb = wk;
        updateReservierung(sessionId, neue_variante_id, neueMenge);
    }
    saveAndRespond(req, res, { erfolg: true });
});

// Artikel entfernen — Reservierung freigeben
router.delete('/:variante_id', (req, res) => {
    const vid = parseInt(req.params.variante_id);
    if (!Number.isInteger(vid) || vid < 1) return res.status(400).json({ fehler: 'Ungültige ID' });

    const sessionId = getSessionId(req);
    req.session.warenkorb = (req.session.warenkorb || []).filter(i => i.variante_id !== vid);

    // Reservierung freigeben
    updateReservierung(sessionId, vid, 0);

    saveAndRespond(req, res, { erfolg: true });
});

/** Synchronisiert Warenkorb mit aktiven Reservierungen (nach Cleanup) */
function syncWarenkorbMitReservierungen(req) {
    const wk = req.session.warenkorb;
    if (!wk || !wk.length) return;

    const sessionId = getSessionId(req);
    const reservierungen = db.prepare('SELECT variante_id, menge FROM reservierungen WHERE session_id = ?')
        .all(sessionId);
    const reservMap = new Map(reservierungen.map(r => [r.variante_id, r.menge]));

    let geaendert = false;
    for (let i = wk.length - 1; i >= 0; i--) {
        const item = wk[i];
        const reserviert = reservMap.get(item.variante_id);
        if (!reserviert) {
            // Reservierung abgelaufen → aus Warenkorb entfernen
            wk.splice(i, 1);
            geaendert = true;
        } else if (reserviert < item.menge) {
            // Teilweise abgelaufen
            item.menge = reserviert;
            geaendert = true;
        }
    }

    if (geaendert) {
        req.session.warenkorb = wk;
    }
}

module.exports = router;