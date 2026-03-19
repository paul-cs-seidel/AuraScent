const { Router } = require('express');
const { db } = require('../database');
const { istEingeloggt } = require('../middleware/authMiddleware');

const router = Router();

// POST /api/bestellen
router.post('/', (req, res) => {
    const wk = req.session.warenkorb || [];
    if (!wk.length)
        return res.json({ erfolg: false, meldung: 'Warenkorb ist leer!' });

    const gesamt = wk.reduce((s, i) => s + i.preis * i.menge, 0);
    const userId = req.session.userId || null;

    const { lastInsertRowid: bid } = db.prepare(
        'INSERT INTO bestellungen (user_id,datum,gesamt) VALUES (?,?,?)'
    ).run(userId, new Date().toLocaleDateString('de-DE'), gesamt);

    const ins = db.prepare(
        'INSERT INTO bestellung_artikel (bestellung_id,artikel_name,preis,menge) VALUES (?,?,?,?)'
    );
    wk.forEach(i => ins.run(bid, i.name, i.preis, i.menge));

    req.session.warenkorb = [];
    res.json({ erfolg: true, bestellungId: bid });
});

module.exports = router;