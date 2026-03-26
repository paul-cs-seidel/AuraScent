const { Router } = require('express');
const { db, cleanupReservierungen } = require('../database');

const router = Router();

// POST /api/bestellen
router.post('/', (req, res) => {
    cleanupReservierungen();

    const wk = req.session.warenkorb || [];
    if (!wk.length)
        return res.status(400).json({ erfolg: false, meldung: 'Warenkorb ist leer!' });

    const sessionId = req.sessionID;

    try {
        // Preise serverseitig ermitteln
        let gesamt = 0;
        const positionen = wk.map(item => {
            const v = db.prepare(`
                SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
                       ak.konzentration, a.name as artikel_name
                FROM artikel_varianten v
                JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
                JOIN artikel a ON a.id = ak.artikel_id
                WHERE v.id = ?
            `).get(item.variante_id);
            if (!v) return null;
            gesamt += v.preis * item.menge;
            return { v, menge: item.menge };
        }).filter(Boolean);

        if (!positionen.length)
            return res.status(400).json({ erfolg: false, meldung: 'Keine gültigen Artikel im Warenkorb.' });

        // Atomare Transaktion: Bestand prüfen + reduzieren + Bestellung anlegen + Reservierungen löschen
        const bestellen = db.transaction(() => {
            // Bestand prüfen und reduzieren (atomar)
            const updateBestand = db.prepare(
                'UPDATE artikel_varianten SET bestand = bestand - ? WHERE id = ? AND bestand >= ?'
            );
            for (const p of positionen) {
                const result = updateBestand.run(p.menge, p.v.id, p.menge);
                if (!result.changes) {
                    throw new Error(`"${p.v.artikel_name}" ist nicht mehr in ausreichender Menge verfügbar.`);
                }
            }

            const userId = req.session.userId || null;
            const { lastInsertRowid: bid } = db.prepare(
                'INSERT INTO bestellungen (user_id,datum,gesamt) VALUES (?,?,?)'
            ).run(userId, new Date().toISOString().split('T')[0], gesamt);

            const ins = db.prepare(
                'INSERT INTO bestellung_artikel (bestellung_id,variante_id,artikel_name,konzentration,ml,preis,menge) VALUES (?,?,?,?,?,?,?)'
            );
            for (const p of positionen) {
                ins.run(bid, p.v.id, p.v.artikel_name, p.v.konzentration, p.v.ml, p.v.preis, p.menge);
            }

            // Reservierungen dieser Session löschen (Bestand wurde ja abgezogen)
            db.prepare('DELETE FROM reservierungen WHERE session_id = ?').run(sessionId);

            return bid;
        });

        const bid = bestellen();
        req.session.warenkorb = [];
        req.session.save(() => res.json({ erfolg: true, bestellungId: bid }));
    } catch (err) {
        res.status(409).json({ erfolg: false, meldung: err.message || 'Bestellung fehlgeschlagen.' });
    }
});

module.exports = router;