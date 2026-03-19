const { Router } = require('express');
const { db } = require('../database');
const { istAdmin } = require('../middleware/authMiddleware');

const router = Router();

router.use(istAdmin);

// Alle Artikel
router.get('/artikel', (req, res) => {
    const artikel = db.prepare(`
        SELECT a.*, k.name as kategorie_name
        FROM artikel a
        JOIN kategorien k ON k.id = a.kategorie_id
    `).all().map(a => ({ ...a, farben: JSON.parse(a.farben) }));
    res.json(artikel);
});

// Artikel hinzufügen
router.post('/artikel', (req, res) => {
    const { kategorie_id, name, beschreibung, preis, farben } = req.body;
    const { lastInsertRowid: id } = db.prepare(
        'INSERT INTO artikel (kategorie_id,name,beschreibung,preis,farben) VALUES (?,?,?,?,?)'
    ).run(kategorie_id, name, beschreibung, preis, JSON.stringify(farben || ['#CCCCCC']));
    res.json({ erfolg: true, id });
});

// Artikel bearbeiten
router.put('/artikel/:id', (req, res) => {
    const { name, beschreibung, preis, farben } = req.body;
    db.prepare('UPDATE artikel SET name=?,beschreibung=?,preis=?,farben=? WHERE id=?')
        .run(name, beschreibung, preis, JSON.stringify(farben), parseInt(req.params.id));
    res.json({ erfolg: true });
});

// Artikel löschen
router.delete('/artikel/:id', (req, res) => {
    db.prepare('DELETE FROM artikel WHERE id = ?').run(parseInt(req.params.id));
    res.json({ erfolg: true });
});

// Kategorien
router.get('/kategorien', (req, res) => {
    res.json(db.prepare('SELECT * FROM kategorien').all());
});

// Nutzer
router.get('/users', (req, res) => {
    res.json(db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users').all());
});

// Alle Bestellungen
router.get('/bestellungen', (req, res) => {
    const bestellungen = db.prepare(`
        SELECT b.*, u.name as user_name, u.email as user_email
        FROM bestellungen b
        LEFT JOIN users u ON u.id = b.user_id
        ORDER BY b.id DESC
    `).all();
    res.json(bestellungen.map(b => ({
        ...b,
        artikel: db.prepare('SELECT * FROM bestellung_artikel WHERE bestellung_id = ?').all(b.id)
    })));
});

module.exports = router;