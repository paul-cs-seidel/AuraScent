const { Router } = require('express');
const { db } = require('../database');

const router = Router();

// Warenkorb anzeigen
router.get('/', (req, res) => {
    res.json(req.session.warenkorb || []);
});

// Artikel hinzufügen
router.post('/', (req, res) => {
    const { id, name, preis } = req.body;
    if (!id || !name || preis === undefined)
        return res.status(400).json({ fehler: 'id, name und preis erforderlich' });

    const wk = req.session.warenkorb || [];
    const ex = wk.find(i => i.id === id && i.name === name);
    ex ? ex.menge++ : wk.push({ id, name, preis, menge: 1 });
    req.session.warenkorb = wk;
    res.json({ erfolg: true });
});

// Menge ändern
router.patch('/', (req, res) => {
    const { id, name, delta } = req.body;
    const wk   = req.session.warenkorb || [];
    const item = wk.find(i => i.id === id && i.name === name);
    if (item) {
        item.menge = Math.max(1, item.menge + delta);
        req.session.warenkorb = wk;
    }
    res.json({ erfolg: true });
});

// Artikel entfernen
router.delete('/:id', (req, res) => {
    const { name } = req.query;
    req.session.warenkorb = (req.session.warenkorb || []).filter(i => {
        if (i.id !== parseInt(req.params.id)) return true;
        if (name && i.name !== name)            return true;
        return false;
    });
    res.json({ erfolg: true });
});

module.exports = router;