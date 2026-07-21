-- AuraScent D1 schema (1:1 aus src/database.js CREATE-TABLE-Statements übersetzt)

CREATE TABLE IF NOT EXISTS kategorien (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    highlight_titel TEXT,
    highlight_text  TEXT,
    highlight_farbe TEXT
);

CREATE TABLE IF NOT EXISTS artikel (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    kategorie_id INTEGER NOT NULL,
    name         TEXT NOT NULL,
    marke        TEXT NOT NULL DEFAULT '',
    duftfamilie  TEXT,
    geschlecht   TEXT NOT NULL DEFAULT 'Unisex',
    sort_order   INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (kategorie_id) REFERENCES kategorien(id)
);

CREATE TABLE IF NOT EXISTS artikel_konzentrationen (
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
);

CREATE TABLE IF NOT EXISTS artikel_varianten (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    konzentration_id INTEGER NOT NULL,
    ml               TEXT NOT NULL,
    preis            REAL NOT NULL,
    bestand          INTEGER NOT NULL DEFAULT 10,
    UNIQUE(konzentration_id, ml),
    FOREIGN KEY (konzentration_id) REFERENCES artikel_konzentrationen(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL UNIQUE,
    passwort    TEXT NOT NULL,
    rolle       TEXT NOT NULL DEFAULT 'user',
    erstellt_am TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bestellungen (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    datum   TEXT NOT NULL,
    gesamt  REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS bestellung_artikel (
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
);

CREATE TABLE IF NOT EXISTS wishlist (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL,
    artikel_id INTEGER NOT NULL,
    UNIQUE(user_id, artikel_id),
    FOREIGN KEY (user_id)    REFERENCES users(id),
    FOREIGN KEY (artikel_id) REFERENCES artikel(id) ON DELETE CASCADE
);

-- Reservierungen: Bestand wird beim Hinzufügen zum Warenkorb für 15 Min reserviert
CREATE TABLE IF NOT EXISTS reservierungen (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id  TEXT NOT NULL,
    variante_id INTEGER NOT NULL,
    menge       INTEGER NOT NULL DEFAULT 1,
    erstellt_am TEXT NOT NULL,
    FOREIGN KEY (variante_id) REFERENCES artikel_varianten(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_reserv_variante ON reservierungen(variante_id);
CREATE INDEX IF NOT EXISTS idx_reserv_session ON reservierungen(session_id);
