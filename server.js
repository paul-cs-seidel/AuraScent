require('dotenv').config();

const crypto    = require('crypto');
const express   = require('express');
const session   = require('express-session');
const FileStore = require('session-file-store')(session);
const helmet    = require('helmet');
const morgan    = require('morgan');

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

const isProd = process.env.NODE_ENV === 'production';

// ── Session secret validation ──────────────────────────────────
const SESSION_SECRET = (() => {
    const secret = process.env.SESSION_SECRET;
    if (!secret || secret.length < 32) {
        if (isProd) {
            console.error('FATAL: SESSION_SECRET muss in .env gesetzt sein (mind. 32 Zeichen).');
            console.error('Generieren mit: node -e "console.log(require(\'crypto\').randomBytes(48).toString(\'hex\'))"');
            process.exit(1);
        }
        console.warn('⚠️  Kein SESSION_SECRET gesetzt – zufälliger Schlüssel wird für Development generiert.');
        return crypto.randomBytes(48).toString('hex');
    }
    return secret;
})();

const app = express();

// ── Trust Proxy ────────────────────────────────────────────────
if (isProd || process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);

// ── Security Headers (helmet) ──────────────────────────────────
if (isProd) {
    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc:  ["'self'"],
                scriptSrc:   ["'self'", "'unsafe-inline'"],
                styleSrc:    ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
                fontSrc:     ["'self'", "https://fonts.gstatic.com"],
                imgSrc:      ["'self'", "data:"],
                connectSrc:  ["'self'"],
                mediaSrc:    ["'self'"],
                objectSrc:   ["'none'"],
                frameSrc:    ["'none'"],
                frameAncestors: ["'none'"],
                baseUri:     ["'self'"],
                formAction:  ["'self'"],
                upgradeInsecureRequests: []
            }
        },
        hsts: { maxAge: 31536000, includeSubDomains: true }
    }));
} else {
    app.use(helmet({
        contentSecurityPolicy: false,
        hsts: false,
        crossOriginEmbedderPolicy: false
    }));
}

// ── Request Logging ────────────────────────────────────────────
app.use(morgan(isProd ? 'combined' : 'dev'));

// ── Body Parser ────────────────────────────────────────────────
app.use(express.json({ limit: '100kb' }));

// ── Static Files ───────────────────────────────────────────────
app.use(express.static('public', {
    maxAge: isProd ? '1d' : 0,
    etag: true
}));

// ── Session ────────────────────────────────────────────────────
app.use(session({
    store:             new FileStore({ path: './sessions', ttl: 86400, retries: 0 }),
    secret:            SESSION_SECRET,
    name:              'sid',
    resave:            false,
    saveUninitialized: false,
    cookie: {
        maxAge:   86400000,
        httpOnly: true,
        sameSite: 'lax',
        secure:   isProd
    }
}));

// ── CSRF Token ─────────────────────────────────────────────────
// Generiert ein CSRF-Token pro Session und stellt es via GET bereit.
// Alle zustandsverändernden Requests müssen das Token im Header senden.
function ensureCsrfToken(session) {
    if (!session._csrf) {
        session._csrf = crypto.randomBytes(32).toString('hex');
    }
    return session._csrf;
}

app.get('/api/csrf-token', (req, res) => {
    const token = ensureCsrfToken(req.session);
    req.session.save(() => res.json({ token }));
});

app.use('/api', (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();

    // Origin-Check
    const origin = req.get('origin');
    if (origin) {
        try {
            if (new URL(origin).host !== req.get('host'))
                return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        } catch {
            return res.status(403).json({ fehler: 'Anfrage abgelehnt' });
        }
    }

    // CSRF-Token-Check
    const token = req.get('X-CSRF-Token');
    if (!req.session._csrf || !token || token !== req.session._csrf) {
        return res.status(403).json({ fehler: 'Ungültiges CSRF-Token' });
    }

    next();
});

// ── Routes ─────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/kategorien', categoryRoutes);
app.use('/api/warenkorb',  cartRoutes);
app.use('/api/bestellen',  orderRoutes);
app.use('/api/user',       userRoutes);
app.use('/api/admin',      adminRoutes);

// ── Global Error Handler ───────────────────────────────────────
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err.stack || err.message);
    res.status(500).json({ fehler: 'Interner Serverfehler' });
});

// ── Start ──────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));