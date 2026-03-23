const { Router } = require('express');
const { db } = require('../database');
const { istEingeloggt } = require('../middleware/authMiddleware');

const router = Router();

// GET /api/user/bestellungen/meine
router.get('/bestellungen/meine', istEingeloggt, (req, res) => {
    const bestellungen = db.prepare(
        'SELECT * FROM bestellungen WHERE user_id = ? ORDER BY id DESC LIMIT 50'
    ).all(req.session.userId);

    if (!bestellungen.length) return res.json([]);

    const bIds = bestellungen.map(b => b.id);
    const placeholders = bIds.map(() => '?').join(',');
    const alleArtikel = db.prepare(
        `SELECT * FROM bestellung_artikel WHERE bestellung_id IN (${placeholders})`
    ).all(...bIds);

    const artikelMap = new Map();
    for (const a of alleArtikel) {
        if (!artikelMap.has(a.bestellung_id)) artikelMap.set(a.bestellung_id, []);
        artikelMap.get(a.bestellung_id).push(a);
    }

    res.json(bestellungen.map(b => ({
        ...b,
        artikel: artikelMap.get(b.id) || []
    })));
});

// GET /api/user/wishlist
router.get('/wishlist', istEingeloggt, (req, res) => {
    const wishItems = db.prepare(`
        SELECT a.*, w.id as wishlist_id
        FROM wishlist w
        JOIN artikel a ON a.id = w.artikel_id
        WHERE w.user_id = ?
    `).all(req.session.userId);

    if (!wishItems.length) return res.json([]);

    const artikelIds = wishItems.map(a => a.id);
    const placeholders = artikelIds.map(() => '?').join(',');

    // Bulk load all concentrations + variants
    const alleKonz = db.prepare(
        `SELECT * FROM artikel_konzentrationen WHERE artikel_id IN (${placeholders}) ORDER BY CASE konzentration
            WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
            WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`
    ).all(...artikelIds);

    const konzMap = new Map();
    const konzIds = [];
    for (const kz of alleKonz) {
        if (!konzMap.has(kz.artikel_id)) konzMap.set(kz.artikel_id, []);
        konzMap.get(kz.artikel_id).push(kz);
        konzIds.push(kz.id);
    }

    let variantenMap = new Map();
    if (konzIds.length) {
        const vPlaceholders = konzIds.map(() => '?').join(',');
        const alleVarianten = db.prepare(
            `SELECT * FROM artikel_varianten WHERE konzentration_id IN (${vPlaceholders})`
        ).all(...konzIds);
        for (const v of alleVarianten) {
            if (!variantenMap.has(v.konzentration_id)) variantenMap.set(v.konzentration_id, []);
            variantenMap.get(v.konzentration_id).push(v);
        }
    }

    const items = wishItems.map(a => {
        const konzList = konzMap.get(a.id) || [];
        const firstKonz = konzList[0] || {};
        const varianten = [];
        for (const kz of konzList) {
            const vars = variantenMap.get(kz.id) || [];
            for (const v of vars) {
                varianten.push({ ...v, konzentration: kz.konzentration, bild_url: kz.bild_url });
            }
        }
        return {
            ...a,
            beschreibung: firstKonz.beschreibung || '',
            bild_url: firstKonz.bild_url || null,
            konzentrationen: konzList.map(kz => kz.konzentration),
            preis: varianten.length ? Math.min(...varianten.map(v => v.preis)) : 0
        };
    });

    res.json(items);
});

// POST /api/user/wishlist (toggle)
router.post('/wishlist', istEingeloggt, (req, res) => {
    const { artikel_id } = req.body;
    if (!Number.isInteger(artikel_id) || artikel_id < 1)
        return res.status(400).json({ fehler: 'Ungültige Artikel-ID' });

    const exists = db.prepare('SELECT id FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .get(req.session.userId, artikel_id);
    if (exists) {
        db.prepare('DELETE FROM wishlist WHERE id = ?').run(exists.id);
        res.json({ erfolg: true, aktion: 'entfernt' });
    } else {
        const artikel = db.prepare('SELECT id FROM artikel WHERE id = ?').get(artikel_id);
        if (!artikel) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });
        db.prepare('INSERT INTO wishlist (user_id,artikel_id) VALUES (?,?)').run(req.session.userId, artikel_id);
        res.json({ erfolg: true, aktion: 'hinzugefügt' });
    }
});

// DELETE /api/user/wishlist/:id
router.delete('/wishlist/:id', istEingeloggt, (req, res) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .run(req.session.userId, id);
    res.json({ erfolg: true });
});

module.exports = router;