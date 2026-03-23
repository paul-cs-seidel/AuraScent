const { Router } = require('express');
const { body, param, validationResult } = require('express-validator');
const { db } = require('../database');
const { istAdmin } = require('../middleware/authMiddleware');
const categoryRoutes = require('./categoriesRoutes');

const router = Router();

router.use(istAdmin);

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ fehler: errors.array()[0].msg });
    next();
}

// Alle Artikel (mit Varianten-Anzahl und Min-Preis)
router.get('/artikel', (req, res) => {
    const artikel = db.prepare(`
        SELECT a.*, k.name as kategorie_name,
               (SELECT COUNT(*) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as varianten_count,
               (SELECT MIN(v.preis) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as preis
        FROM artikel a
        JOIN kategorien k ON k.id = a.kategorie_id
        ORDER BY a.kategorie_id, a.sort_order, a.id
    `).all();
    res.json(artikel);
});

// Reihenfolge ändern
router.put('/artikel/reorder', (req, res) => {
    const { order } = req.body;
    if (!Array.isArray(order)) return res.status(400).json({ fehler: 'order muss ein Array sein' });
    const stmt = db.prepare('UPDATE artikel SET sort_order = ? WHERE id = ?');
    const run = db.transaction((items) => {
        for (const item of items) {
            if (!Number.isInteger(item.id) || item.id < 1) continue;
            if (!Number.isInteger(item.sort_order)) continue;
            stmt.run(item.sort_order, item.id);
        }
    });
    run(order);
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// Einzelnen Artikel mit Konzentrationen + Varianten
router.get('/artikel/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const a = db.prepare('SELECT a.*, k.name as kategorie_name FROM artikel a JOIN kategorien k ON k.id = a.kategorie_id WHERE a.id = ?').get(id);
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    const konzentrationen = db.prepare(`SELECT * FROM artikel_konzentrationen WHERE artikel_id = ? ORDER BY CASE konzentration
        WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
        WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`).all(id);
    for (const k of konzentrationen) {
        k.varianten = db.prepare('SELECT * FROM artikel_varianten WHERE konzentration_id = ? ORDER BY id').all(k.id);
    }
    res.json({ ...a, konzentrationen });
});

// Artikel Grunddaten bearbeiten
router.put('/artikel/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { name, marke, duftfamilie, geschlecht } = req.body;
    if (name && (typeof name !== 'string' || name.length > 255))
        return res.status(400).json({ fehler: 'Ungültiger Name' });
    const a = db.prepare('SELECT id FROM artikel WHERE id = ?').get(id);
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    db.prepare(`UPDATE artikel SET
        name = COALESCE(?, name),
        marke = COALESCE(?, marke),
        duftfamilie = COALESCE(?, duftfamilie),
        geschlecht = COALESCE(?, geschlecht)
        WHERE id = ?`
    ).run(name || null, marke ?? null, duftfamilie ?? null, geschlecht || null, id);
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// Artikel anlegen (nur Grunddaten – Konzentrationen + Varianten über Detail-View)
router.post('/artikel', [
    body('kategorie_id').isInt({ min: 1 }).withMessage('kategorie_id erforderlich'),
    body('name').trim().escape().isLength({ min: 1, max: 255 }).withMessage('Name erforderlich (max. 255 Zeichen)'),
    body('marke').optional().trim().escape().isLength({ max: 255 }),
    body('duftfamilie').optional().trim().escape().isLength({ max: 255 }),
    body('geschlecht').optional().isIn(['Herren', 'Damen', 'Unisex']).withMessage('Ungültiges Geschlecht'),
], handleValidationErrors, (req, res) => {
    const { kategorie_id, name, marke, duftfamilie, geschlecht } = req.body;

    const kat = db.prepare('SELECT id FROM kategorien WHERE id = ?').get(kategorie_id);
    if (!kat) return res.status(404).json({ fehler: 'Kategorie nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel (kategorie_id,name,marke,duftfamilie,geschlecht) VALUES (?,?,?,?,?)'
        ).run(
            kategorie_id,
            name,
            marke || '',
            duftfamilie || '',
            geschlecht || 'Unisex'
        );

        categoryRoutes.invalidateCache();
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
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// ── KONZENTRATIONEN ───────────────────────────────────────────

// Konzentration hinzufügen
router.post('/konzentrationen', [
    body('artikel_id').isInt({ min: 1 }).withMessage('artikel_id erforderlich'),
    body('konzentration').trim().escape().notEmpty().withMessage('konzentration erforderlich'),
    body('beschreibung').optional().trim().escape(),
    body('kopfnoten').optional().trim().escape(),
    body('herznoten').optional().trim().escape(),
    body('basisnoten').optional().trim().escape(),
    body('bild_url').optional().trim(),
], handleValidationErrors, (req, res) => {
    const { artikel_id, konzentration, beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = req.body;
    const a = db.prepare('SELECT id FROM artikel WHERE id = ?').get(artikel_id);
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel_konzentrationen (artikel_id,konzentration,beschreibung,kopfnoten,herznoten,basisnoten,bild_url) VALUES (?,?,?,?,?,?,?)'
        ).run(artikel_id, konzentration, beschreibung || '', kopfnoten || '', herznoten || '', basisnoten || '', bild_url || null);
        categoryRoutes.invalidateCache();
        res.json({ erfolg: true, id });
    } catch (err) {
        if (err.message?.includes('UNIQUE')) return res.status(409).json({ fehler: 'Konzentration existiert bereits' });
        res.status(500).json({ fehler: 'Konzentration konnte nicht erstellt werden.' });
    }
});

// Konzentration bearbeiten
router.put('/konzentrationen/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = req.body;
    const k = db.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').get(id);
    if (!k) return res.status(404).json({ fehler: 'Konzentration nicht gefunden' });

    db.prepare(`UPDATE artikel_konzentrationen SET
        beschreibung = ?, kopfnoten = ?, herznoten = ?, basisnoten = ?, bild_url = ?
        WHERE id = ?`
    ).run(
        (beschreibung ?? '').trim(),
        (kopfnoten ?? '').trim(),
        (herznoten ?? '').trim(),
        (basisnoten ?? '').trim(),
        (bild_url ?? '').trim() || null,
        id
    );
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// Konzentration löschen
router.delete('/konzentrationen/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel_konzentrationen WHERE id = ?').run(id);
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// ── VARIANTEN ─────────────────────────────────────────────────

// Variante hinzufügen
router.post('/varianten', (req, res) => {
    const { konzentration_id, ml, preis } = req.body;
    if (!konzentration_id || !ml || typeof preis !== 'number' || preis <= 0)
        return res.status(400).json({ fehler: 'konzentration_id, ml und preis erforderlich' });
    const k = db.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').get(konzentration_id);
    if (!k) return res.status(404).json({ fehler: 'Konzentration nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel_varianten (konzentration_id,ml,preis,bestand) VALUES (?,?,?,?)'
        ).run(konzentration_id, ml, preis, 10);
        categoryRoutes.invalidateCache();
        res.json({ erfolg: true, id });
    } catch (err) {
        if (err.message?.includes('UNIQUE')) return res.status(409).json({ fehler: 'ml-Variante existiert bereits' });
        res.status(500).json({ fehler: 'Variante konnte nicht erstellt werden.' });
    }
});

// Variante bearbeiten
router.put('/varianten/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { preis, bestand } = req.body;
    const v = db.prepare('SELECT id FROM artikel_varianten WHERE id = ?').get(id);
    if (!v) return res.status(404).json({ fehler: 'Variante nicht gefunden' });

    if (preis !== undefined) {
        if (typeof preis !== 'number' || preis <= 0 || preis > 99999) return res.status(400).json({ fehler: 'Ungültiger Preis' });
        db.prepare('UPDATE artikel_varianten SET preis = ? WHERE id = ?').run(preis, id);
    }
    if (bestand !== undefined) {
        if (!Number.isInteger(bestand) || bestand < 0 || bestand > 99999) return res.status(400).json({ fehler: 'Ungültiger Bestand' });
        db.prepare('UPDATE artikel_varianten SET bestand = ? WHERE id = ?').run(bestand, id);
    }
    categoryRoutes.invalidateCache();
    res.json({ erfolg: true });
});

// Variante löschen
router.delete('/varianten/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel_varianten WHERE id = ?').run(id);
    categoryRoutes.invalidateCache();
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
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 50, 1), 200);
    const offset = Math.max(parseInt(req.query.offset) || 0, 0);
    const bestellungen = db.prepare(`
        SELECT b.*, u.name as user_name, u.email as user_email
        FROM bestellungen b
        LEFT JOIN users u ON u.id = b.user_id
        ORDER BY b.id DESC
        LIMIT ? OFFSET ?
    `).all(limit, offset);
    const total = db.prepare('SELECT COUNT(*) as c FROM bestellungen').get().c;
    res.json({
        bestellungen: bestellungen.map(b => ({
            ...b,
            artikel: db.prepare('SELECT * FROM bestellung_artikel WHERE bestellung_id = ?').all(b.id)
        })),
        total,
        limit,
        offset
    });
});

module.exports = router;