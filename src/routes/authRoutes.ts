import { Router, Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { db, hashPassword, verifyPassword, validatePassword } from '../database';

const router = Router();

// Rate-Limiting für Login & Register (sliding window)
const loginAttempts = new Map<string, number[]>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

setInterval(() => {
    const now = Date.now();
    for (const [ip, timestamps] of loginAttempts) {
        const recent = timestamps.filter(t => now - t < WINDOW_MS);
        if (recent.length === 0) loginAttempts.delete(ip);
        else loginAttempts.set(ip, recent);
    }
}, 600000);

function rateLimitLogin(req: Request, res: Response, next: NextFunction): void {
    const ip = req.ip ?? 'unknown';
    const now = Date.now();
    const timestamps = (loginAttempts.get(ip) || []).filter(t => now - t < WINDOW_MS);
    if (timestamps.length >= MAX_ATTEMPTS) {
        res.status(429).json({ erfolg: false, meldung: 'Zu viele Versuche. Bitte 15 Minuten warten.' });
        return;
    }
    timestamps.push(now);
    loginAttempts.set(ip, timestamps);
    next();
}

function handleValidationErrors(req: Request, res: Response, next: NextFunction): void {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ erfolg: false, meldung: errors.array()[0].msg });
        return;
    }
    next();
}

interface UserRow {
    id: number;
    name: string;
    email: string;
    salt: string;
    passwort: string;
    rolle: string;
    erstellt_am: string;
}

router.post('/register', rateLimitLogin, [
    body('name').trim().escape().isLength({ min: 2, max: 100 }).withMessage('Name muss 2–100 Zeichen haben.'),
    body('email').trim().normalizeEmail().isEmail().withMessage('Ungültige E-Mail-Adresse.'),
    body('passwort').isString().isLength({ min: 8, max: 128 }).withMessage('Passwort muss 8–128 Zeichen haben.'),
], handleValidationErrors, (req: Request, res: Response) => {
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
        req.session.userId = Number(id);
        const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(Number(id));
        req.session.save(() => res.json({ erfolg: true, user }));
    });
});

router.post('/login', rateLimitLogin, [
    body('email').trim().normalizeEmail().isEmail().withMessage('E-Mail und Passwort erforderlich.'),
    body('passwort').isString().notEmpty().withMessage('E-Mail und Passwort erforderlich.'),
], handleValidationErrors, (req: Request, res: Response) => {
    const { email, passwort } = req.body;

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as UserRow | undefined;
    if (!user)
        return res.status(401).json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' });

    if (!verifyPassword(passwort, user.passwort))
        return res.status(401).json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' });

    req.session.regenerate(() => {
        req.session.userId = user.id;
        const { salt, passwort: _pw, ...safe } = user;
        req.session.save(() => res.json({ erfolg: true, user: safe }));
    });
});

router.post('/logout', (req: Request, res: Response) => {
    req.session.destroy(() => {
        res.clearCookie('sid');
        res.json({ erfolg: true });
    });
});

router.get('/me', (req: Request, res: Response) => {
    if (!req.session.userId) return res.json({ user: null });
    const user = db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').get(req.session.userId);
    res.json({ user: user || null });
});

export default router;
