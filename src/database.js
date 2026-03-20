const Database = require('better-sqlite3');
const crypto   = require('crypto');
const bcrypt   = require('bcryptjs');

const db = new Database('shop.db');

// Fremdschlüssel aktivieren
db.pragma('foreign_keys = ON');

// ── MIGRATION: Konzentrations-Tabelle erkennen ─────────────────
const hasKonzTable = db.prepare("SELECT COUNT(*) as c FROM sqlite_master WHERE type='table' AND name='artikel_konzentrationen'").get();
if (!hasKonzTable || hasKonzTable.c === 0) {
    db.exec('DROP TABLE IF EXISTS bestellung_artikel');
    db.exec('DROP TABLE IF EXISTS bestellungen');
    db.exec('DROP TABLE IF EXISTS wishlist');
    db.exec('DROP TABLE IF EXISTS artikel_varianten');
    db.exec('DROP TABLE IF EXISTS artikel_konzentrationen');
    db.exec('DROP TABLE IF EXISTS artikel');
    db.exec('DROP TABLE IF EXISTS kategorien');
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
    FOREIGN KEY (kategorie_id) REFERENCES kategorien(id)
)`);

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
    salt        TEXT NOT NULL,
    passwort    TEXT NOT NULL,
    rolle       TEXT NOT NULL DEFAULT 'user',
    erstellt_am TEXT NOT NULL
)`);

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

// ── ML-OPTIONEN & KONZENTRATIONEN ──────────────────────────────
const ML_OPTIONEN = ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'];
const KONZENTRATIONEN = ['Eau de Cologne', 'Eau de Toilette', 'Eau de Parfum', 'Parfum', 'Elixir'];

// ── PASSWORT HELPERS ───────────────────────────────────────────
function hashPassword(password) {
    return bcrypt.hashSync(password, 12);
}

function verifyPassword(password, hash, salt) {
    if (hash.startsWith('$2')) return bcrypt.compareSync(password, hash);
    return crypto.createHash('sha256').update(password + salt).digest('hex') === hash;
}

module.exports = { db, hashPassword, verifyPassword, ML_OPTIONEN, KONZENTRATIONEN };