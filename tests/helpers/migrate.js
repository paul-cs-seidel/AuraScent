import initSql from '../../migrations/0001_init.sql?raw';
import seedSql from '../../migrations/0002_seed.sql?raw';

function splitStatements(sql) {
    return sql
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length && s.replace(/--.*$/gm, '').trim().length > 0);
}

/** Schema + Seed-Daten in eine (leere) D1-Testdatenbank laden */
export async function applyMigrations(DB) {
    await DB.batch(splitStatements(initSql).map(s => DB.prepare(s)));
    await DB.batch(splitStatements(seedSql).map(s => DB.prepare(s)));
}
