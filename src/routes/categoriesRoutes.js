const { Router } = require('express');
const { db } = require('../database');

const router = Router();

router.get('/', (req, res) => {
    const kats = db.prepare('SELECT * FROM kategorien').all();
    const result = kats.map(k => {
        const artikelRows = db.prepare('SELECT * FROM artikel WHERE kategorie_id = ?').all(k.id);
        const artikel = artikelRows.map(a => {
            const varianten = db.prepare('SELECT * FROM artikel_varianten WHERE artikel_id = ?').all(a.id);
            const farben = [...new Set(varianten.map(v => v.farbe))];
            const preise = varianten.map(v => v.preis);
            return {
                ...a,
                farben,
                preis: Math.min(...preise),
                groessen_typ: k.groessen_typ,
                varianten
            };
        });
        return { ...k, artikel };
    });
    res.json(result);
});

module.exports = router;