import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';

const db = new Database('shop.db');
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

// Migration: drop legacy schema if concentration table is missing
const hasKonzTable = db.prepare("SELECT COUNT(*) as c FROM sqlite_master WHERE type='table' AND name='artikel_konzentrationen'").get() as { c: number } | undefined;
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

// Constants
export const ML_OPTIONEN: string[] = ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'];
export const KONZENTRATIONEN: string[] = ['Eau de Cologne', 'Eau de Toilette', 'Eau de Parfum', 'Parfum', 'Elixir'];

// Password Helpers
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export function validatePassword(password: string): string | null {
    if (!password || password.length < PASSWORD_MIN_LENGTH) {
        return 'Passwort muss mindestens 8 Zeichen haben.';
    }
    if (!PASSWORD_REGEX.test(password)) {
        return 'Passwort muss Groß-, Kleinbuchstaben und eine Zahl enthalten.';
    }
    return null;
}

export function hashPassword(password: string): string {
    return bcrypt.hashSync(password, 12);
}

export function verifyPassword(password: string, hash: string): boolean {
    if (!hash.startsWith('$2')) return false;
    return bcrypt.compareSync(password, hash);
}

export { db };
