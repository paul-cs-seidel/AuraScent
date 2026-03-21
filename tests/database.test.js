const { describe, it, before } = require('node:test');
const assert = require('node:assert/strict');

// database.js bootstraps schema on require
const { db, hashPassword, verifyPassword, validatePassword, ML_OPTIONEN, KONZENTRATIONEN } = require('../src/database');

describe('validatePassword', () => {
    it('rejects short passwords', () => {
        assert.ok(validatePassword('Ab1'));
    });

    it('rejects passwords without uppercase', () => {
        assert.ok(validatePassword('abcdefg1'));
    });

    it('rejects passwords without lowercase', () => {
        assert.ok(validatePassword('ABCDEFG1'));
    });

    it('rejects passwords without digit', () => {
        assert.ok(validatePassword('Abcdefgh'));
    });

    it('accepts valid passwords', () => {
        assert.equal(validatePassword('Abcdefg1'), null);
    });
});

describe('hashPassword / verifyPassword', () => {
    it('hashes and verifies correctly', () => {
        const hash = hashPassword('TestPass1');
        assert.ok(hash.startsWith('$2'));
        assert.ok(verifyPassword('TestPass1', hash));
        assert.ok(!verifyPassword('WrongPass1', hash));
    });

    it('rejects legacy non-bcrypt hashes', () => {
        assert.ok(!verifyPassword('test', 'sha256legacyhash'));
    });
});

describe('constants', () => {
    it('has ML options', () => {
        assert.ok(ML_OPTIONEN.length > 0);
        assert.ok(ML_OPTIONEN.includes('50ml'));
    });

    it('has concentration options', () => {
        assert.ok(KONZENTRATIONEN.length > 0);
        assert.ok(KONZENTRATIONEN.includes('Eau de Parfum'));
    });
});

describe('database schema', () => {
    it('has all required tables', () => {
        const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map(r => r.name);
        for (const t of ['kategorien', 'artikel', 'artikel_konzentrationen', 'artikel_varianten', 'users', 'bestellungen', 'bestellung_artikel', 'wishlist']) {
            assert.ok(tables.includes(t), `Missing table: ${t}`);
        }
    });

    it('enforces foreign keys', () => {
        const fk = db.prepare('PRAGMA foreign_keys').get();
        assert.equal(fk.foreign_keys, 1);
    });
});
