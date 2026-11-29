import { describe, it, beforeAll, expect } from 'vitest';
import { env } from 'cloudflare:test';
import { applyMigrations } from './helpers/migrate.js';
import { hashPassword, verifyPassword, validatePassword, ML_OPTIONEN, KONZENTRATIONEN } from '../src/worker/lib/db.js';

describe('validatePassword', () => {
    it('rejects short passwords', () => {
        expect(validatePassword('Ab1')).toBeTruthy();
    });

    it('rejects passwords without uppercase', () => {
        expect(validatePassword('abcdefg1')).toBeTruthy();
    });

    it('rejects passwords without lowercase', () => {
        expect(validatePassword('ABCDEFG1')).toBeTruthy();
    });

    it('rejects passwords without digit', () => {
        expect(validatePassword('Abcdefgh')).toBeTruthy();
    });

    it('accepts valid passwords', () => {
        expect(validatePassword('Abcdefg1')).toBeNull();
    });
});

describe('hashPassword / verifyPassword', () => {
    it('hashes and verifies correctly', () => {
        const hash = hashPassword('TestPass1');
        expect(hash.startsWith('$2')).toBe(true);
        expect(verifyPassword('TestPass1', hash)).toBe(true);
        expect(verifyPassword('WrongPass1', hash)).toBe(false);
    });

    it('rejects legacy non-bcrypt hashes', () => {
        expect(verifyPassword('test', 'sha256legacyhash')).toBe(false);
    });
});

describe('constants', () => {
    it('has ML options', () => {
        expect(ML_OPTIONEN.length).toBeGreaterThan(0);
        expect(ML_OPTIONEN).toContain('50ml');
    });

    it('has concentration options', () => {
        expect(KONZENTRATIONEN.length).toBeGreaterThan(0);
        expect(KONZENTRATIONEN).toContain('Eau de Parfum');
    });
});

describe('D1 schema (nach Migration)', () => {
    beforeAll(async () => {
        await applyMigrations(env.DB);
    });

    it('has all required tables', async () => {
        const { results } = await env.DB.prepare(
            "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
        ).all();
        const tables = results.map(r => r.name);
        for (const t of ['kategorien', 'artikel', 'artikel_konzentrationen', 'artikel_varianten', 'users', 'bestellungen', 'bestellung_artikel', 'wishlist', 'reservierungen']) {
            expect(tables, `Missing table: ${t}`).toContain(t);
        }
    });

    it('seeded categories and articles', async () => {
        const kat = await env.DB.prepare('SELECT COUNT(*) as c FROM kategorien').first();
        const art = await env.DB.prepare('SELECT COUNT(*) as c FROM artikel').first();
        expect(kat.c).toBe(10);
        expect(art.c).toBe(80);
    });

    it('seed creates no user accounts', async () => {
        const users = await env.DB.prepare('SELECT COUNT(*) as c FROM users').first();
        expect(users.c).toBe(0);
    });
});
