const { Router } = require('express');
const { db, hashPassword, generateSalt } = require('../database');

const router = Router();

router.post('/register', (req, res) => {
    const { name, email, passwort } = req.body;
    if (!name || !email || !passwort)
        return res.json({ erfolg: false, meldung: 'Alle Felder ausfüllen.' });

    if (db.prepare('SELECT id FROM users WHERE email = ?').get(email))
        return res.json({ erfolg: false, meldung: 'E-Mail bereits registriert.' });

    const salt = generateSalt();
    const hash = hashPassword(passwort, salt);
    const { lastInsertRowid: id } = db.prepare(
        'INSERT INTO users (name,email,salt,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?,?)'
    ).run(name, email, salt, hash, 'user', new Date().toLocaleDateString('de-DE'));

    req.session.userId = id;
    const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(id);
    res.json({ erfolg: true, user });
});

router.post('/login', (req, res) => {
    const { email, passwort } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user)
        return res.json({ erfolg: false, meldung: 'E-Mail nicht gefunden.' });

    if (hashPassword(passwort, user.salt) !== user.passwort)
        return res.json({ erfolg: false, meldung: 'Falsches Passwort.' });

    req.session.userId = user.id;
    const { salt, passwort: pw, ...safe } = user;
    res.json({ erfolg: true, user: safe });
});

router.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ erfolg: true });
});

router.get('/me', (req, res) => {
    if (!req.session.userId) return res.json({ user: null });
    const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(req.session.userId);
    res.json({ user: user || null });
});

module.exports = router;