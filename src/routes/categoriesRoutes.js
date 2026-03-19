const { Router } = require('express');
const { db } = require('../database');

const router = Router();

router.get('/', (req, res) => {
    const kats = db.prepare('SELECT * FROM kategorien').all();
    const result = kats.map(k => ({
        ...k,
        artikel: db.prepare('SELECT * FROM artikel WHERE kategorie_id = ?').all(k.id)
            .map(a => ({ ...a, farben: JSON.parse(a.farben) }))
    }));
    res.json(result);
});

module.exports = router;