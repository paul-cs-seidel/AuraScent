// Wandelt src/worker/seed-data.js in migrations/0002_seed.sql um (D1-kompatible INSERT-Statements
// mit expliziten IDs, damit alle Fremdschlüssel-Referenzen erhalten bleiben).
//
// Aufruf: node scripts/generate-seed-sql.mjs

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { kategorien, artikel, artikelKonzentrationen, artikelVarianten, adminUser } from '../src/worker/seed-data.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

function sqlValue(v) {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number') return String(v);
    return `'${String(v).replace(/'/g, "''")}'`;
}

function insertStatements(table, columns, rows) {
    return rows.map(row =>
        `INSERT INTO ${table} (${columns.join(',')}) VALUES (${columns.map(c => sqlValue(row[c])).join(',')});`
    ).join('\n');
}

const sql = [
    '-- Generiert von scripts/generate-seed-sql.mjs aus src/worker/seed-data.js — nicht von Hand bearbeiten.',
    '',
    '-- Kategorien',
    insertStatements('kategorien', ['id', 'name', 'slug', 'highlight_titel', 'highlight_text', 'highlight_farbe'], kategorien),
    '',
    '-- Artikel',
    insertStatements('artikel', ['id', 'kategorie_id', 'name', 'marke', 'duftfamilie', 'geschlecht', 'sort_order'], artikel),
    '',
    '-- Konzentrationen',
    insertStatements('artikel_konzentrationen', ['id', 'artikel_id', 'konzentration', 'beschreibung', 'kopfnoten', 'herznoten', 'basisnoten', 'bild_url'], artikelKonzentrationen),
    '',
    '-- Varianten',
    insertStatements('artikel_varianten', ['id', 'konzentration_id', 'ml', 'preis', 'bestand'], artikelVarianten),
    '',
    '-- Admin-User (Login: admin@shop.de / admin123 — Passwort direkt nach dem ersten Deploy ändern)',
    insertStatements('users', ['id', 'name', 'email', 'passwort', 'rolle', 'erstellt_am'], [adminUser]),
    ''
].join('\n');

writeFileSync(join(__dirname, '..', 'migrations', '0002_seed.sql'), sql);
console.log('migrations/0002_seed.sql geschrieben:', sql.length, 'Bytes');
