import { Hono } from 'hono';
import { Session } from './lib/session.js';
import authRoutes from './routes/auth.js';
import categoriesRoutes from './routes/categories.js';
import cartRoutes from './routes/cart.js';
import ordersRoutes from './routes/orders.js';
import userRoutes from './routes/user.js';
import adminRoutes from './routes/admin.js';

const app = new Hono();

// ── Security-Header (Ersatz für helmet) ─────────────────────────
app.use('*', async (c, next) => {
    await next();
    const isHttps = new URL(c.req.url).protocol === 'https:';

    c.header('X-Content-Type-Options', 'nosniff');
    c.header('X-Frame-Options', 'DENY');
    c.header('Referrer-Policy', 'no-referrer');
    c.header('Cross-Origin-Opener-Policy', 'same-origin');

    const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "script-src-attr 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https://cdn.flaconi.net https://cdn.flaconi.de https://cdn.notinoimg.com https://media.parfumo.com",
        "connect-src 'self'",
        "media-src 'self'",
        "object-src 'none'",
        "frame-src 'none'",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'"
    ];
    if (isHttps) csp.push('upgrade-insecure-requests');
    c.header('Content-Security-Policy', csp.join('; '));
    if (isHttps) c.header('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
});

// ── Session laden (KV-gestützt, ersetzt express-session) ────────
app.use('*', async (c, next) => {
    const session = await Session.load(c);
    c.set('session', session);
    await next();
    await session.saveIfDirty();
});

// ── CSRF-Token bereitstellen ─────────────────────────────────────
app.get('/api/csrf-token', (c) => {
    const session = c.get('session');
    const token = session.ensureCsrfToken();
    return c.json({ token });
});

// ── Origin- + CSRF-Check für mutierende /api-Requests ────────────
app.use('/api/*', async (c, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(c.req.method)) return next();

    const origin = c.req.header('Origin');
    if (origin) {
        try {
            if (new URL(origin).host !== new URL(c.req.url).host)
                return c.json({ fehler: 'Anfrage abgelehnt' }, 403);
        } catch {
            return c.json({ fehler: 'Anfrage abgelehnt' }, 403);
        }
    }

    const session = c.get('session');
    const token = c.req.header('X-CSRF-Token');
    if (!session.get('_csrf') || !token || token !== session.get('_csrf')) {
        return c.json({ fehler: 'Ungültiges CSRF-Token' }, 403);
    }
    await next();
});

// ── Routes ────────────────────────────────────────────────────
app.route('/api/auth', authRoutes);
app.route('/api/kategorien', categoriesRoutes);
app.route('/api/warenkorb', cartRoutes);
app.route('/api/bestellen', ordersRoutes);
app.route('/api/user', userRoutes);
app.route('/api/admin', adminRoutes);

// ── Globaler Error-Handler ────────────────────────────────────
app.onError((err, c) => {
    console.error('Unhandled error:', err.stack || err.message);
    return c.json({ fehler: 'Interner Serverfehler' }, 500);
});

export default app;
