import { describe, it, beforeAll, expect } from 'vitest';
import { env } from 'cloudflare:test';
import { applyMigrations } from './helpers/migrate.js';
import { apiRequest, getCsrf } from './helpers/request.js';

// Hinweis: @cloudflare/vitest-pool-workers isoliert D1/KV-State standardmaessig pro it()-Block
// (isolatedStorage). Schritte, die aufeinander aufbauen (z.B. registrieren -> erneut registrieren),
// muessen deshalb innerhalb desselben it()-Blocks laufen; unabhaengige Tests holen sich jeweils
// ihre eigene frische Session via getCsrf().
beforeAll(async () => {
    await applyMigrations(env.DB);
});

describe('Auth Routes', () => {
    const email = `test_${Date.now()}@example.com`;

    it('POST /api/auth/register - missing fields returns 400', async () => {
        const { cookie, token: csrf } = await getCsrf();
        const res = await apiRequest('POST', '/api/auth/register', { body: {}, cookie, csrf });
        expect(res.status).toBe(400);
    });

    it('POST /api/auth/register - weak password returns 400', async () => {
        const { cookie, token: csrf } = await getCsrf();
        const res = await apiRequest('POST', '/api/auth/register', {
            body: { name: 'Test', email, passwort: 'weak' }, cookie, csrf
        });
        expect(res.status).toBe(400);
    });

    it('register -> doppelte E-Mail -> falsches Passwort -> Login', async () => {
        let fresh = await getCsrf();
        let res = await apiRequest('POST', '/api/auth/register', {
            body: { name: 'Tester', email, passwort: 'StrongPass1' }, cookie: fresh.cookie, csrf: fresh.token
        });
        expect(res.status).toBe(200);
        expect(res.body.erfolg).toBe(true);
        expect(res.body.user?.email).toBe(email);

        fresh = await getCsrf();
        res = await apiRequest('POST', '/api/auth/register', {
            body: { name: 'Tester2', email, passwort: 'StrongPass1' }, cookie: fresh.cookie, csrf: fresh.token
        });
        expect(res.status).toBe(409);

        fresh = await getCsrf();
        res = await apiRequest('POST', '/api/auth/login', {
            body: { email, passwort: 'WrongPass1' }, cookie: fresh.cookie, csrf: fresh.token
        });
        expect(res.status).toBe(401);

        fresh = await getCsrf();
        res = await apiRequest('POST', '/api/auth/login', {
            body: { email, passwort: 'StrongPass1' }, cookie: fresh.cookie, csrf: fresh.token
        });
        expect(res.status).toBe(200);
        expect(res.body.erfolg).toBe(true);
    });

    it('GET /api/auth/me - unauthenticated returns null user', async () => {
        const { cookie } = await getCsrf();
        const res = await apiRequest('GET', '/api/auth/me', { cookie });
        expect(res.status).toBe(200);
        expect(res.body.user).toBeNull();
    });
});

describe('Categories Route', () => {
    it('GET /api/kategorien returns categories with articles', async () => {
        const res = await apiRequest('GET', '/api/kategorien');
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0].name).toBeTruthy();
        expect(Array.isArray(res.body[0].artikel)).toBe(true);
    });
});

describe('Cart Routes', () => {
    it('GET /api/warenkorb - empty cart', async () => {
        const { cookie } = await getCsrf();
        const res = await apiRequest('GET', '/api/warenkorb', { cookie });
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });

    it('POST /api/warenkorb - invalid variante_id returns 400', async () => {
        const { cookie, token: csrf } = await getCsrf();
        const res = await apiRequest('POST', '/api/warenkorb', { body: { variante_id: -1 }, cookie, csrf });
        expect(res.status).toBe(400);
    });

    it('POST /api/warenkorb - non-existent variante returns 404', async () => {
        const { cookie, token: csrf } = await getCsrf();
        const res = await apiRequest('POST', '/api/warenkorb', { body: { variante_id: 999999 }, cookie, csrf });
        expect(res.status).toBe(404);
    });

    it('POST /api/warenkorb - gueltige Variante wird hinzugefuegt', async () => {
        const { cookie, token: csrf } = await getCsrf();
        const variant = await env.DB.prepare('SELECT id FROM artikel_varianten ORDER BY id LIMIT 1').first();
        const res = await apiRequest('POST', '/api/warenkorb', {
            body: { variante_id: variant.id, menge: 1 }, cookie, csrf
        });
        expect(res.status).toBe(200);
        expect(res.body.erfolg).toBe(true);

        const view = await apiRequest('GET', '/api/warenkorb', { cookie });
        expect(view.body.length).toBe(1);
        expect(view.body[0].id).toBe(variant.id);
    });
});

describe('Bestellung - Race Condition bei knappem Bestand', () => {
    it('nur eine von zwei gleichzeitigen Bestellungen fuer den letzten Artikel geht durch', async () => {
        const variant = await env.DB.prepare('SELECT id FROM artikel_varianten ORDER BY id DESC LIMIT 1').first();
        const varianteId = variant.id;

        const sessionA = await getCsrf();
        const sessionB = await getCsrf();

        const addA = await apiRequest('POST', '/api/warenkorb', {
            body: { variante_id: varianteId, menge: 1 }, cookie: sessionA.cookie, csrf: sessionA.token
        });
        const addB = await apiRequest('POST', '/api/warenkorb', {
            body: { variante_id: varianteId, menge: 1 }, cookie: sessionB.cookie, csrf: sessionB.token
        });
        expect(addA.status).toBe(200);
        expect(addB.status).toBe(200);

        // Bestand kuenstlich auf 1 setzen (simuliert Knappheit unabhaengig von den Reservierungen)
        await env.DB.prepare('UPDATE artikel_varianten SET bestand = 1 WHERE id = ?').bind(varianteId).run();

        const [resA, resB] = await Promise.all([
            apiRequest('POST', '/api/bestellen', { body: {}, cookie: addA.cookie, csrf: sessionA.token }),
            apiRequest('POST', '/api/bestellen', { body: {}, cookie: addB.cookie, csrf: sessionB.token })
        ]);

        const stati = [resA.status, resB.status].sort();
        expect(stati).toEqual([200, 409]);

        const finalStock = await env.DB.prepare('SELECT bestand FROM artikel_varianten WHERE id = ?').bind(varianteId).first();
        expect(finalStock.bestand).toBe(0);
    });
});
