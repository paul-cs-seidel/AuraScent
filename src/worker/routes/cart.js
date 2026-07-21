import { Hono } from 'hono';
import { cleanupReservierungen, verfuegbarerBestandFuerSession } from '../lib/db.js';

const cart = new Hono();

/** Reservierung für diese Session + Variante aktualisieren */
async function updateReservierung(DB, sessionId, varianteId, menge) {
    if (menge <= 0) {
        await DB.prepare('DELETE FROM reservierungen WHERE session_id = ? AND variante_id = ?')
            .bind(sessionId, varianteId).run();
        return;
    }
    const existing = await DB.prepare('SELECT id FROM reservierungen WHERE session_id = ? AND variante_id = ?')
        .bind(sessionId, varianteId).first();
    if (existing) {
        await DB.prepare('UPDATE reservierungen SET menge = ?, erstellt_am = ? WHERE id = ?')
            .bind(menge, new Date().toISOString(), existing.id).run();
    } else {
        await DB.prepare('INSERT INTO reservierungen (session_id, variante_id, menge, erstellt_am) VALUES (?,?,?,?)')
            .bind(sessionId, varianteId, menge, new Date().toISOString()).run();
    }
}

/** Synchronisiert Warenkorb mit aktiven Reservierungen (nach Cleanup) */
async function syncWarenkorbMitReservierungen(DB, session) {
    const wk = session.get('warenkorb');
    if (!wk || !wk.length) return;

    const sessionId = session.id;
    const { results: reservierungen } = await DB.prepare(
        'SELECT variante_id, menge FROM reservierungen WHERE session_id = ?'
    ).bind(sessionId).all();
    const reservMap = new Map(reservierungen.map(r => [r.variante_id, r.menge]));

    let geaendert = false;
    for (let i = wk.length - 1; i >= 0; i--) {
        const item = wk[i];
        const reserviert = reservMap.get(item.variante_id);
        if (!reserviert) {
            wk.splice(i, 1);
            geaendert = true;
        } else if (reserviert < item.menge) {
            item.menge = reserviert;
            geaendert = true;
        }
    }

    if (geaendert) session.set('warenkorb', wk);
}

// Warenkorb anzeigen (mit vollen Varianten-Details + verfügbarer Bestand)
cart.get('/', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    await cleanupReservierungen(DB);

    const sessionId = session.id;
    await syncWarenkorbMitReservierungen(DB, session);

    const wk = session.get('warenkorb') || [];
    if (!wk.length) return c.json([]);

    const ids = wk.map(item => item.variante_id);
    const placeholders = ids.map(() => '?').join(',');

    const { results: varianten } = await DB.prepare(`
        SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
               ak.konzentration, ak.bild_url, ak.bild_url as artikel_bild_url, ak.artikel_id,
               a.name as artikel_name, a.marke
        FROM artikel_varianten v
        JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
        JOIN artikel a ON a.id = ak.artikel_id
        WHERE v.id IN (${placeholders})
    `).bind(...ids).all();

    const variantenMap = new Map(varianten.map(v => [v.id, v]));

    const konzIds = [...new Set(varianten.map(v => v.konzentration_id))];
    let geschwisterMap = new Map();
    if (konzIds.length) {
        const kPlaceholders = konzIds.map(() => '?').join(',');
        const { results: alleSchwester } = await DB.prepare(
            `SELECT id, ml, konzentration_id FROM artikel_varianten WHERE konzentration_id IN (${kPlaceholders})`
        ).bind(...konzIds).all();
        for (const g of alleSchwester) {
            if (!geschwisterMap.has(g.konzentration_id)) geschwisterMap.set(g.konzentration_id, []);
            geschwisterMap.get(g.konzentration_id).push({ id: g.id, ml: g.ml });
        }
    }

    const result = (await Promise.all(wk.map(async item => {
        const v = variantenMap.get(item.variante_id);
        if (!v) return null;
        const verfuegbar = await verfuegbarerBestandFuerSession(DB, item.variante_id, sessionId);
        return { ...v, menge: item.menge, verfuegbar, geschwister: geschwisterMap.get(v.konzentration_id) || [] };
    }))).filter(Boolean);

    return c.json(result);
});

// Artikel hinzufügen (per variante_id) — mit Reservierung
cart.post('/', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    await cleanupReservierungen(DB);

    const body = await c.req.json().catch(() => ({}));
    const { variante_id, menge } = body;
    if (!Number.isInteger(variante_id) || variante_id < 1)
        return c.json({ fehler: 'variante_id erforderlich' }, 400);

    const variante = await DB.prepare('SELECT * FROM artikel_varianten WHERE id = ?').bind(variante_id).first();
    if (!variante) return c.json({ fehler: 'Variante nicht gefunden' }, 404);

    const sessionId = session.id;
    const verfuegbar = await verfuegbarerBestandFuerSession(DB, variante_id, sessionId);
    if (verfuegbar <= 0) return c.json({ fehler: 'Artikel momentan nicht verfügbar.' }, 409);

    const wk = session.get('warenkorb') || [];
    const ex = wk.find(i => i.variante_id === variante_id);
    const aktuellImWk = ex ? ex.menge : 0;

    const parsedMenge = parseInt(menge);
    const gewuenscht = Number.isInteger(parsedMenge) ? Math.max(1, parsedMenge) : 1;
    const neueMenge = Math.min(aktuellImWk + gewuenscht, verfuegbar);

    if (neueMenge <= aktuellImWk)
        return c.json({ fehler: `Nur noch ${verfuegbar} Stück verfügbar.` }, 409);

    if (ex) {
        ex.menge = neueMenge;
    } else {
        wk.push({ variante_id, menge: neueMenge - aktuellImWk });
    }
    session.set('warenkorb', wk);

    await updateReservierung(DB, sessionId, variante_id, neueMenge);
    return c.json({ erfolg: true, menge: neueMenge, verfuegbar });
});

// Menge ändern — mit Bestandsprüfung
cart.patch('/', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    await cleanupReservierungen(DB);

    const body = await c.req.json().catch(() => ({}));
    const { variante_id, delta } = body;
    if (!Number.isInteger(variante_id) || !Number.isInteger(delta) || Math.abs(delta) > 10)
        return c.json({ fehler: 'Ungültige Parameter' }, 400);

    const wk = session.get('warenkorb') || [];
    const item = wk.find(i => i.variante_id === variante_id);
    if (!item) return c.json({ erfolg: true });

    const sessionId = session.id;

    if (delta > 0) {
        const verfuegbar = await verfuegbarerBestandFuerSession(DB, variante_id, sessionId);
        const neueMenge = Math.min(item.menge + delta, verfuegbar);
        if (neueMenge <= item.menge)
            return c.json({ fehler: `Maximale Menge erreicht (${verfuegbar} verfügbar).` }, 409);
        item.menge = neueMenge;
    } else {
        item.menge = Math.max(1, item.menge + delta);
    }

    session.set('warenkorb', wk);
    await updateReservierung(DB, sessionId, variante_id, item.menge);
    return c.json({ erfolg: true });
});

// Variante tauschen (ml wechseln) — mit Reservierung
cart.put('/variante', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    await cleanupReservierungen(DB);

    const body = await c.req.json().catch(() => ({}));
    const { variante_id, neue_variante_id } = body;
    if (!variante_id || !neue_variante_id)
        return c.json({ fehler: 'variante_id und neue_variante_id erforderlich' }, 400);

    const neueVariante = await DB.prepare('SELECT id FROM artikel_varianten WHERE id = ?').bind(neue_variante_id).first();
    if (!neueVariante) return c.json({ fehler: 'Neue Variante nicht gefunden' }, 404);

    const sessionId = session.id;
    const wk = session.get('warenkorb') || [];
    const item = wk.find(i => i.variante_id === variante_id);
    const existing = wk.find(i => i.variante_id === neue_variante_id);

    if (item && existing && item !== existing) {
        const verfuegbar = await verfuegbarerBestandFuerSession(DB, neue_variante_id, sessionId);
        const neueMenge = Math.min(existing.menge + item.menge, verfuegbar);
        existing.menge = neueMenge;
        session.set('warenkorb', wk.filter(i => i.variante_id !== variante_id));
        await updateReservierung(DB, sessionId, variante_id, 0);
        await updateReservierung(DB, sessionId, neue_variante_id, neueMenge);
    } else if (item) {
        const verfuegbar = await verfuegbarerBestandFuerSession(DB, neue_variante_id, sessionId);
        const neueMenge = Math.min(item.menge, verfuegbar);
        if (neueMenge <= 0) return c.json({ fehler: 'Neue Variante nicht verfügbar.' }, 409);
        await updateReservierung(DB, sessionId, variante_id, 0);
        item.variante_id = neue_variante_id;
        item.menge = neueMenge;
        session.set('warenkorb', wk);
        await updateReservierung(DB, sessionId, neue_variante_id, neueMenge);
    }
    return c.json({ erfolg: true });
});

// Artikel entfernen — Reservierung freigeben
cart.delete('/:variante_id', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    const vid = parseInt(c.req.param('variante_id'));
    if (!Number.isInteger(vid) || vid < 1) return c.json({ fehler: 'Ungültige ID' }, 400);

    const sessionId = session.id;
    session.set('warenkorb', (session.get('warenkorb') || []).filter(i => i.variante_id !== vid));

    await updateReservierung(DB, sessionId, vid, 0);
    return c.json({ erfolg: true });
});

export default cart;
