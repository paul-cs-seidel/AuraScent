const { Router } = require('express');
const { db, hashPassword, verifyPassword } = require('../database');

const router = Router();

// Rate-Limiting für Login & Register
const loginAttempts = {};
// Periodisch alte IPs aufräumen (alle 10 Minuten)
setInterval(() => {
    const now = Date.now();
    for (const ip of Object.keys(loginAttempts)) {
        loginAttempts[ip] = loginAttempts[ip].filter(t => now - t < 900000);
        if (!loginAttempts[ip].length) delete loginAttempts[ip];
    }
}, 600000);

function rateLimitLogin(req, res, next) {
    const ip = req.ip;
    const now = Date.now();
    if (!loginAttempts[ip]) loginAttempts[ip] = [];
    loginAttempts[ip] = loginAttempts[ip].filter(t => now - t < 900000);
    if (loginAttempts[ip].length >= 5)
        return res.status(429).json({ erfolg: false, meldung: 'Zu viele Versuche. Bitte 15 Minuten warten.' });
    loginAttempts[ip].push(now);
    next();
}

router.post('/register', rateLimitLogin, (req, res) => {
    const { name, email, passwort } = req.body;
    if (!name || !email || !passwort)
        return res.json({ erfolg: false, meldung: 'Alle Felder ausfüllen.' });

    if (passwort.length < 6)
        return res.json({ erfolg: false, meldung: 'Passwort muss mindestens 6 Zeichen haben.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return res.json({ erfolg: false, meldung: 'Ungültige E-Mail-Adresse.' });

    if (db.prepare('SELECT id FROM users WHERE email = ?').get(email))
        return res.json({ erfolg: false, meldung: 'E-Mail bereits registriert.' });

    const hash = hashPassword(passwort);
    const { lastInsertRowid: id } = db.prepare(
        'INSERT INTO users (name,email,salt,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?,?)'
    ).run(name, email, '', hash, 'user', new Date().toISOString().split('T')[0]);

    req.session.userId = id;
    const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(id);
    res.json({ erfolg: true, user });
});

router.post('/login', rateLimitLogin, (req, res) => {
    const { email, passwort } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user)
        return res.json({ erfolg: false, meldung: 'E-Mail nicht gefunden.' });

    if (!verifyPassword(passwort, user.passwort, user.salt))
        return res.json({ erfolg: false, meldung: 'Falsches Passwort.' });

    // Alten SHA256-Hash automatisch auf bcrypt upgraden
    if (!user.passwort.startsWith('$2')) {
        const newHash = hashPassword(passwort);
        db.prepare('UPDATE users SET passwort = ?, salt = ? WHERE id = ?').run(newHash, '', user.id);
    }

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