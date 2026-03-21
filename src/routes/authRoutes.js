const { Router } = require('express');
const { body, validationResult } = require('express-validator');
const { db, hashPassword, verifyPassword, validatePassword } = require('../database');

const router = Router();

// Rate-Limiting für Login & Register (sliding window)
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 Minuten

// Periodisch alte IPs aufräumen (alle 10 Minuten)
setInterval(() => {
    const now = Date.now();
    for (const [ip, timestamps] of loginAttempts) {
        const recent = timestamps.filter(t => now - t < WINDOW_MS);
        if (recent.length === 0) loginAttempts.delete(ip);
        else loginAttempts.set(ip, recent);
    }
}, 600000);

function rateLimitLogin(req, res, next) {
    const ip = req.ip;
    const now = Date.now();
    const timestamps = (loginAttempts.get(ip) || []).filter(t => now - t < WINDOW_MS);
    if (timestamps.length >= MAX_ATTEMPTS)
        return res.status(429).json({ erfolg: false, meldung: 'Zu viele Versuche. Bitte 15 Minuten warten.' });
    timestamps.push(now);
    loginAttempts.set(ip, timestamps);
    next();
}

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ erfolg: false, meldung: errors.array()[0].msg });
    next();
}

router.post('/register', rateLimitLogin, [
    body('name').trim().escape().isLength({ min: 2, max: 100 }).withMessage('Name muss 2–100 Zeichen haben.'),
    body('email').trim().normalizeEmail().isEmail().withMessage('Ungültige E-Mail-Adresse.'),
    body('passwort').isString().isLength({ min: 8, max: 128 }).withMessage('Passwort muss 8–128 Zeichen haben.'),
], handleValidationErrors, (req, res) => {
    const { name, email, passwort } = req.body;

    const pwError = validatePassword(passwort);
    if (pwError)
        return res.status(400).json({ erfolg: false, meldung: pwError });

    if (db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase()))
        return res.status(409).json({ erfolg: false, meldung: 'E-Mail bereits registriert.' });

    const hash = hashPassword(passwort);
    const { lastInsertRowid: id } = db.prepare(
        'INSERT INTO users (name,email,salt,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?,?)'
    ).run(name, email, '', hash, 'user', new Date().toISOString().split('T')[0]);

    req.session.regenerate(() => {
        req.session.userId = id;
        const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(id);
        req.session.save(() => res.json({ erfolg: true, user }));
    });
});

router.post('/login', rateLimitLogin, [
    body('email').trim().normalizeEmail().isEmail().withMessage('E-Mail und Passwort erforderlich.'),
    body('passwort').isString().notEmpty().withMessage('E-Mail und Passwort erforderlich.'),
], handleValidationErrors, (req, res) => {
    const { email, passwort } = req.body;

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user)
        return res.status(401).json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' });

    if (!verifyPassword(passwort, user.passwort))
        return res.status(401).json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' });

    req.session.regenerate(() => {
        req.session.userId = user.id;
        const { salt, passwort: pw, ...safe } = user;
        req.session.save(() => res.json({ erfolg: true, user: safe }));
    });
});

router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('sid');
        res.json({ erfolg: true });
    });
});

router.get('/me', (req, res) => {
    if (!req.session.userId) return res.json({ user: null });
    const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(req.session.userId);
    res.json({ user: user || null });
});

module.exports = router;