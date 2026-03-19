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
    `).all(req.session.userId).map(a => ({ ...a, farben: JSON.parse(a.farben) }));
    res.json(items);
});

// POST /api/user/wishlist (toggle)
router.post('/wishlist', istEingeloggt, (req, res) => {
    const { artikel_id } = req.body;
    try {
        db.prepare('INSERT INTO wishlist (user_id,artikel_id) VALUES (?,?)').run(req.session.userId, artikel_id);
        res.json({ erfolg: true, aktion: 'hinzugefügt' });
    } catch {
        db.prepare('DELETE FROM wishlist WHERE user_id = ? AND artikel_id = ?').run(req.session.userId, artikel_id);
        res.json({ erfolg: true, aktion: 'entfernt' });
    }
});

// DELETE /api/user/wishlist/:id
router.delete('/wishlist/:id', istEingeloggt, (req, res) => {
    db.prepare('DELETE FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .run(req.session.userId, parseInt(req.params.id));
    res.json({ erfolg: true });
});

module.exports = router;