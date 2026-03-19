const Database = require('better-sqlite3');
const crypto   = require('crypto');

const db = new Database('shop.db');

// Fremdschlüssel aktivieren
db.pragma('foreign_keys = ON');

// ── TABELLEN ───────────────────────────────────────────────────
db.exec(`CREATE TABLE IF NOT EXISTS kategorien (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL,
    highlight_titel TEXT,
    highlight_text  TEXT,
    highlight_farbe TEXT
)`);

db.exec(`CREATE TABLE IF NOT EXISTS artikel (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    kategorie_id INTEGER NOT NULL,
    name         TEXT    NOT NULL,
    beschreibung TEXT,
    preis        REAL    NOT NULL,
    farben       TEXT    NOT NULL DEFAULT '[]',
    FOREIGN KEY (kategorie_id) REFERENCES kategorien(id)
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
    artikel_name  TEXT    NOT NULL,
    preis         REAL    NOT NULL,
    menge         INTEGER NOT NULL,
    FOREIGN KEY (bestellung_id) REFERENCES bestellungen(id)
)`);

db.exec(`CREATE TABLE IF NOT EXISTS wishlist (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL,
    artikel_id INTEGER NOT NULL,
    UNIQUE(user_id, artikel_id),
    FOREIGN KEY (user_id)    REFERENCES users(id),
    FOREIGN KEY (artikel_id) REFERENCES artikel(id)
)`);

// ── MIGRATIONEN ────────────────────────────────────────────────
['ALTER TABLE bestellungen ADD COLUMN user_id INTEGER REFERENCES users(id)'].forEach(sql => {
    try { db.exec(sql); } catch (_) { /* Spalte existiert bereits */ }
});

// ── PASSWORT HELPERS ───────────────────────────────────────────
function hashPassword(password, salt) {
    return crypto.createHash('sha256').update(password + salt).digest('hex');
}

function generateSalt() {
    return crypto.randomBytes(16).toString('hex');
}

module.exports = { db, hashPassword, generateSalt };