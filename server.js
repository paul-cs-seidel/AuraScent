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
app.use(express.static('public'));

app.use(session({
    store:             new FileStore({ path: './sessions', ttl: 86400, retries: 0 }),
    secret:            'shop-secret-2024',
    resave:            false,
    saveUninitialized: false,
    cookie:            { maxAge: 86400000 } // 24h
}));

// ── API ROUTEN ─────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/kategorien', categoryRoutes);
app.use('/api/warenkorb',  cartRoutes);
app.use('/api/bestellen',  orderRoutes);
app.use('/api/user',       userRoutes);
app.use('/api/admin',      adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ http://localhost:${PORT}`));