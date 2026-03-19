const { Router } = require('express');
const { db, GROESSEN_MAP } = require('../database');
const { istAdmin } = require('../middleware/authMiddleware');

const router = Router();

router.use(istAdmin);

// Alle Artikel (mit Varianten-Anzahl und Min-Preis)
router.get('/artikel', (req, res) => {
    const artikel = db.prepare(`
        SELECT a.*, k.name as kategorie_name, k.groessen_typ,
               (SELECT COUNT(*) FROM artikel_varianten WHERE artikel_id = a.id) as varianten_count,
               (SELECT MIN(preis) FROM artikel_varianten WHERE artikel_id = a.id) as preis
        FROM artikel a
        JOIN kategorien k ON k.id = a.kategorie_id
    `).all();
    res.json(artikel);
});

// Artikel hinzufügen (generiert automatisch Varianten)
router.post('/artikel', (req, res) => {
    const { kategorie_id, name, beschreibung, preis, farben } = req.body;
    if (!kategorie_id || !name || !preis)
        return res.status(400).json({ fehler: 'kategorie_id, name und preis erforderlich' });

    if (typeof name !== 'string' || name.length > 255)
        return res.status(400).json({ fehler: 'Ungültiger Artikelname' });
    if (typeof preis !== 'number' || isNaN(preis) || preis <= 0 || preis > 99999)
        return res.status(400).json({ fehler: 'Ungültiger Preis' });
    if (beschreibung && (typeof beschreibung !== 'string' || beschreibung.length > 1000))
        return res.status(400).json({ fehler: 'Ungültige Beschreibung' });

    const hexRegex = /^#[0-9A-Fa-f]{6}$/;
    const colors = (Array.isArray(farben) && farben.length) ? farben : ['#CCCCCC'];
    if (!colors.every(f => typeof f === 'string' && hexRegex.test(f)))
        return res.status(400).json({ fehler: 'Ungültiges Farbformat (erwartet #RRGGBB)' });

    const kat = db.prepare('SELECT groessen_typ FROM kategorien WHERE id = ?').get(kategorie_id);
    if (!kat) return res.status(404).json({ fehler: 'Kategorie nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel (kategorie_id,name,beschreibung) VALUES (?,?,?)'
        ).run(kategorie_id, name.trim(), (beschreibung || '').trim());

        const groessen = GROESSEN_MAP[kat.groessen_typ] || ['One Size'];
        const insV = db.prepare('INSERT INTO artikel_varianten (artikel_id,farbe,groesse,preis,bestand) VALUES (?,?,?,?,?)');
        for (const farbe of colors) {
            for (const groesse of groessen) {
                insV.run(id, farbe, groesse, preis, 10);
            }
        }

        res.json({ erfolg: true, id });
    } catch (err) {
        res.status(500).json({ fehler: 'Artikel konnte nicht erstellt werden.' });
    }
});

// Artikel löschen (CASCADE löscht Varianten)
router.delete('/artikel/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel WHERE id = ?').run(id);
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