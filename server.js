const express   = require('express');
const session   = require('express-session');
const FileStore = require('session-file-store')(session);

// DB + Seed beim Start
require('./src/database');
const { seed, seedAdmin } = require('./src/seed');
seed();
seedAdmin();

// Routes
const authRoutes = require('./src/routes/authRoutes');
const categoryRoutes = require('./src/routes/categoriesRoutes');
const cartRoutes     = require('./src/routes/cartRoutes');
const orderRoutes    = require('./src/routes/ordersRoutes');
const userRoutes     = require('./src/routes/userRoutes');
const adminRoutes    = require('./src/routes/adminRoutes');

const app = express();

app.use(express.json());

// Sicherheits-Header
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});

app.use(express.static('public'));

app.use(session({
    store:             new FileStore({ path: './sessions', ttl: 86400, retries: 0 }),
    secret:            process.env.SESSION_SECRET || 'shop-secret-dev-only',
    resave:            false,
    saveUninitialized: false,
    cookie:            { maxAge: 86400000, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' }
}));

// CSRF-Schutz (strikte Origin-Prüfung)
app.use('/api', (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.get('origin');
    const host = req.get('host');
    if (origin) {
        try {
            const originHost = new URL(origin).host;
            if (originHost !== host) return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        } catch {
            return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        }
    }
    next();
});

// ── API ROUTEN ─────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/kategorien', categoryRoutes);
app.use('/api/warenkorb',  cartRoutes);
app.use('/api/bestellen',  orderRoutes);
app.use('/api/user',       userRoutes);
app.use('/api/admin',      adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ http://localhost:${PORT}`));