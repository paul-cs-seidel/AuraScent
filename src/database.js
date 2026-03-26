const Database = require('better-sqlite3');
const bcrypt   = require('bcryptjs');

const db = new Database('shop.db');
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

// Migration: drop legacy schema if concentration table is missing
const hasKonzTable = db.prepare("SELECT COUNT(*) as c FROM sqlite_master WHERE type='table' AND name='artikel_konzentrationen'").get();
if (!hasKonzTable || hasKonzTable.c === 0) {
    ['bestellung_artikel','bestellungen','wishlist','artikel_varianten','artikel_konzentrationen','artikel','kategorien']
        .forEach(t => db.exec(`DROP TABLE IF EXISTS ${t}`));
}

// ── TABELLEN ───────────────────────────────────────────────────
db.exec(`CREATE TABLE IF NOT EXISTS kategorien (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    highlight_titel TEXT,
    highlight_text  TEXT,
    highlight_farbe TEXT
)`);

db.exec(`CREATE TABLE IF NOT EXISTS artikel (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    kategorie_id INTEGER NOT NULL,
    name         TEXT NOT NULL,
    marke        TEXT NOT NULL DEFAULT '',
    duftfamilie  TEXT,
    geschlecht   TEXT NOT NULL DEFAULT 'Unisex',
    sort_order   INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (kategorie_id) REFERENCES kategorien(id)
)`);

// Migration: add sort_order column if missing
try {
    db.exec(`ALTER TABLE artikel ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0`);
} catch { /* column already exists */ }

db.exec(`CREATE TABLE IF NOT EXISTS artikel_konzentrationen (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    artikel_id    INTEGER NOT NULL,
    konzentration TEXT NOT NULL,
    beschreibung  TEXT,
    kopfnoten     TEXT,
    herznoten     TEXT,
    basisnoten    TEXT,
    bild_url      TEXT,
    UNIQUE(artikel_id, konzentration),
    FOREIGN KEY (artikel_id) REFERENCES artikel(id) ON DELETE CASCADE
)`);

db.exec(`CREATE TABLE IF NOT EXISTS artikel_varianten (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    konzentration_id INTEGER NOT NULL,
    ml               TEXT NOT NULL,
    preis            REAL NOT NULL,
    bestand          INTEGER NOT NULL DEFAULT 10,
    UNIQUE(konzentration_id, ml),
    FOREIGN KEY (konzentration_id) REFERENCES artikel_konzentrationen(id) ON DELETE CASCADE
)`);

db.exec(`CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL UNIQUE,
    passwort    TEXT NOT NULL,
    rolle       TEXT NOT NULL DEFAULT 'user',
    erstellt_am TEXT NOT NULL
)`);

// Migration: remove legacy salt column
try {
    db.exec('ALTER TABLE users DROP COLUMN salt');
} catch { /* column already removed or never existed */ }

db.exec(`CREATE TABLE IF NOT EXISTS bestellungen (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    datum   TEXT NOT NULL,
    gesamt  REAL NOT NULL
)`);

db.exec(`CREATE TABLE IF NOT EXISTS bestellung_artikel (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    bestellung_id INTEGER NOT NULL,
    variante_id   INTEGER,
    artikel_name  TEXT NOT NULL,
    konzentration TEXT,
    ml            TEXT,
    preis         REAL NOT NULL,
    menge         INTEGER NOT NULL,
    FOREIGN KEY (bestellung_id) REFERENCES bestellungen(id),
    FOREIGN KEY (variante_id)   REFERENCES artikel_varianten(id)
)`);

db.exec(`CREATE TABLE IF NOT EXISTS wishlist (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL,
    artikel_id INTEGER NOT NULL,
    UNIQUE(user_id, artikel_id),
    FOREIGN KEY (user_id)    REFERENCES users(id),
    FOREIGN KEY (artikel_id) REFERENCES artikel(id) ON DELETE CASCADE
)`);

// Reservierungen: Bestand wird beim Hinzufügen zum Warenkorb für 15 Min reserviert
db.exec(`CREATE TABLE IF NOT EXISTS reservierungen (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id  TEXT NOT NULL,
    variante_id INTEGER NOT NULL,
    menge       INTEGER NOT NULL DEFAULT 1,
    erstellt_am TEXT NOT NULL,
    FOREIGN KEY (variante_id) REFERENCES artikel_varianten(id) ON DELETE CASCADE
)`);

// Index für schnelle Abfragen
try { db.exec('CREATE INDEX IF NOT EXISTS idx_reserv_variante ON reservierungen(variante_id)'); } catch {}
try { db.exec('CREATE INDEX IF NOT EXISTS idx_reserv_session ON reservierungen(session_id)'); } catch {}

// Reservierungs-TTL: 15 Minuten
const RESERVATION_TTL_MS = 15 * 60 * 1000;

/** Abgelaufene Reservierungen löschen */
function cleanupReservierungen() {
    const cutoff = new Date(Date.now() - RESERVATION_TTL_MS).toISOString();
    db.prepare('DELETE FROM reservierungen WHERE erstellt_am < ?').run(cutoff);
}

/** Verfügbaren Bestand berechnen (Bestand minus aktive Reservierungen) */
function verfuegbarerBestand(varianteId) {
    cleanupReservierungen();
    const row = db.prepare(`
        SELECT v.bestand - COALESCE(SUM(r.menge), 0) as verfuegbar
        FROM artikel_varianten v
        LEFT JOIN reservierungen r ON r.variante_id = v.id
        WHERE v.id = ?
    `).get(varianteId);
    return row ? Math.max(0, row.verfuegbar) : 0;
}

/** Verfügbaren Bestand für eine Session (eigene Reservierung nicht abgezogen) */
function verfuegbarerBestandFuerSession(varianteId, sessionId) {
    cleanupReservierungen();
    const row = db.prepare(`
        SELECT v.bestand - COALESCE(SUM(CASE WHEN r.session_id != ? THEN r.menge ELSE 0 END), 0) as verfuegbar
        FROM artikel_varianten v
        LEFT JOIN reservierungen r ON r.variante_id = v.id
        WHERE v.id = ?
    `).get(sessionId, varianteId);
    return row ? Math.max(0, row.verfuegbar) : 0;
}

// Cleanup alle 60 Sekunden
setInterval(cleanupReservierungen, 60_000);

// Constants
const ML_OPTIONEN     = ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'];
const KONZENTRATIONEN = ['Eau de Cologne', 'Eau de Toilette', 'Eau de Parfum', 'Parfum', 'Elixir'];

// Password Helpers
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function validatePassword(password) {
    if (!password || password.length < PASSWORD_MIN_LENGTH) {
        return 'Passwort muss mindestens 8 Zeichen haben.';
    }
    if (!PASSWORD_REGEX.test(password)) {
        return 'Passwort muss Groß-, Kleinbuchstaben und eine Zahl enthalten.';
    }
    return null;
}

function hashPassword(password) {
    return bcrypt.hashSync(password, 12);
}

function verifyPassword(password, hash) {
    if (!hash.startsWith('$2')) return false; // Reject legacy hashes
    return bcrypt.compareSync(password, hash);
}

module.exports = { db, hashPassword, verifyPassword, validatePassword, ML_OPTIONEN, KONZENTRATIONEN, RESERVATION_TTL_MS, cleanupReservierungen, verfuegbarerBestand, verfuegbarerBestandFuerSession };