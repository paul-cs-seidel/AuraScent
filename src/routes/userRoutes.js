const { Router } = require('express');
const { db } = require('../database');
const { istEingeloggt } = require('../middleware/authMiddleware');

const router = Router();

// GET /api/user/bestellungen/meine
router.get('/bestellungen/meine', istEingeloggt, (req, res) => {
    const bestellungen = db.prepare(
        'SELECT * FROM bestellungen WHERE user_id = ? ORDER BY id DESC'
    ).all(req.session.userId);

    res.json(bestellungen.map(b => ({
        ...b,
        artikel: db.prepare(
            'SELECT * FROM bestellung_artikel WHERE bestellung_id = ?'
        ).all(b.id)
    })));
});

// GET /api/user/wishlist
router.get('/wishlist', istEingeloggt, (req, res) => {
    const items = db.prepare(`
        SELECT a.*, w.id as wishlist_id
        FROM wishlist w
        JOIN artikel a ON a.id = w.artikel_id
        WHERE w.user_id = ?
    `).all(req.session.userId).map(a => {
        const konzList = db.prepare('SELECT * FROM artikel_konzentrationen WHERE artikel_id = ? ORDER BY id').all(a.id);
        const firstKonz = konzList[0] || {};
        const varianten = [];
        for (const kz of konzList) {
            const vars = db.prepare('SELECT * FROM artikel_varianten WHERE konzentration_id = ?').all(kz.id);
            for (const v of vars) {
                varianten.push({ ...v, konzentration: kz.konzentration, bild_url: kz.bild_url });
            }
        }
        const konzentrationen = konzList.map(kz => kz.konzentration);
        return {
            ...a,
            beschreibung: firstKonz.beschreibung || '',
            bild_url: firstKonz.bild_url || null,
            konzentrationen,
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