const express   = require('express');
const session   = require('express-session');
const FileStore = require('session-file-store')(session);

require('./src/database');
const { seed, seedAdmin } = require('./src/seed');
seed();
seedAdmin();

const authRoutes     = require('./src/routes/authRoutes');
const categoryRoutes = require('./src/routes/categoriesRoutes');
const cartRoutes     = require('./src/routes/cartRoutes');
const orderRoutes    = require('./src/routes/ordersRoutes');
const userRoutes     = require('./src/routes/userRoutes');
const adminRoutes    = require('./src/routes/adminRoutes');

const app = express();
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-XSS-Protection', '0');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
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

// CSRF Protection
app.use('/api', (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.get('origin');
    if (origin) {
        try {
            if (new URL(origin).host !== req.get('host'))
                return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        } catch {
            return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        }
    }
    next();
});

app.use('/api/auth',       authRoutes);
app.use('/api/kategorien', categoryRoutes);
app.use('/api/warenkorb',  cartRoutes);
app.use('/api/bestellen',  orderRoutes);
app.use('/api/user',       userRoutes);
app.use('/api/admin',      adminRoutes);

// Global Error Handler
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err.message);
    res.status(500).json({ fehler: 'Interner Serverfehler' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));