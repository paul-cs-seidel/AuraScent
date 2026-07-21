import { Hono } from 'hono';
import validator from 'validator';
import { hashPassword, verifyPassword, validatePassword } from '../lib/db.js';
import { rateLimitLogin } from '../lib/ratelimit.js';

const auth = new Hono();

auth.post('/register', rateLimitLogin, async (c) => {
    const body = await c.req.json().catch(() => ({}));
    let { name, email, passwort } = body;

    name = typeof name === 'string' ? validator.escape(name.trim()) : '';
    email = typeof email === 'string' ? (validator.normalizeEmail(email.trim()) || '') : '';

    if (name.length < 2 || name.length > 100)
        return c.json({ erfolg: false, meldung: 'Name muss 2–100 Zeichen haben.' }, 400);
    if (!email || !validator.isEmail(email))
        return c.json({ erfolg: false, meldung: 'Ungültige E-Mail-Adresse.' }, 400);
    if (typeof passwort !== 'string' || passwort.length < 8 || passwort.length > 128)
        return c.json({ erfolg: false, meldung: 'Passwort muss 8–128 Zeichen haben.' }, 400);

    const pwError = validatePassword(passwort);
    if (pwError) return c.json({ erfolg: false, meldung: pwError }, 400);

    const DB = c.env.DB;
    if (await DB.prepare('SELECT id FROM users WHERE email = ?').bind(email.toLowerCase()).first())
        return c.json({ erfolg: false, meldung: 'E-Mail bereits registriert.' }, 409);

    const hash = hashPassword(passwort);
    const erstelltAm = new Date().toISOString().split('T')[0];
    const { meta } = await DB.prepare(
        'INSERT INTO users (name,email,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?)'
    ).bind(name, email, hash, 'user', erstelltAm).run();
    const id = meta.last_row_id;

    const session = c.get('session');
    await session.regenerate();
    session.set('userId', id);
    const user = await DB.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').bind(id).first();
    return c.json({ erfolg: true, user });
});

auth.post('/login', rateLimitLogin, async (c) => {
    const body = await c.req.json().catch(() => ({}));
    let { email, passwort } = body;
    email = typeof email === 'string' ? (validator.normalizeEmail(email.trim()) || '') : '';

    if (!email || !validator.isEmail(email))
        return c.json({ erfolg: false, meldung: 'E-Mail und Passwort erforderlich.' }, 400);
    if (typeof passwort !== 'string' || !passwort)
        return c.json({ erfolg: false, meldung: 'E-Mail und Passwort erforderlich.' }, 400);

    const DB = c.env.DB;
    const user = await DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
    if (!user) return c.json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' }, 401);
    if (!verifyPassword(passwort, user.passwort))
        return c.json({ erfolg: false, meldung: 'E-Mail oder Passwort falsch.' }, 401);

    const session = c.get('session');
    await session.regenerate();
    session.set('userId', user.id);
    const { passwort: _pw, ...safe } = user;
    return c.json({ erfolg: true, user: safe });
});

auth.post('/logout', async (c) => {
    const session = c.get('session');
    await session.destroy();
    return c.json({ erfolg: true });
});

auth.get('/me', async (c) => {
    const session = c.get('session');
    const userId = session.get('userId');
    if (!userId) return c.json({ user: null });
    const user = await c.env.DB.prepare('SELECT id,name,email,rolle,erstellt_am FROM users WHERE id = ?').bind(userId).first();
    return c.json({ user: user || null });
});

export default auth;
