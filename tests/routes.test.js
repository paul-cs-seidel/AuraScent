const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const express = require('express');
const session = require('express-session');

// Bootstrap DB
require('../src/database');
require('../src/seed').seed();

const authRoutes = require('../src/routes/authRoutes');
const cartRoutes = require('../src/routes/cartRoutes');
const categoryRoutes = require('../src/routes/categoriesRoutes');

function createTestApp() {
    const app = express();
    app.set('trust proxy', true);
    app.use(express.json());
    app.use(session({
        secret: 'test-secret-32-chars-minimum!!!!!',
        resave: false,
        saveUninitialized: true,
        cookie: { secure: false }
    }));

    // Inject CSRF token for tests
    app.use((req, _res, next) => {
        req.session._csrf = 'test-token';
        next();
    });

    app.use('/api/auth', authRoutes);
    app.use('/api/warenkorb', cartRoutes);
    app.use('/api/kategorien', categoryRoutes);
    return app;
}

let _testReqCounter = 0;
function request(server, method, path, body, cookie) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, `http://localhost:${server.address().port}`);
        const opts = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname,
            method,
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': 'test-token',
                'X-Forwarded-For': `10.0.0.${++_testReqCounter % 254 + 1}`,
            }
        };
        if (cookie) opts.headers['Cookie'] = cookie;
        const req = http.request(opts, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        status: res.statusCode,
                        headers: res.headers,
                        body: data ? JSON.parse(data) : null
                    });
                } catch {
                    resolve({ status: res.statusCode, headers: res.headers, body: data });
                }
            });
        });
        req.on('error', reject);
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
}

describe('Auth Routes', () => {
    let server;
    const email = `test_${Date.now()}@example.com`;

    before(() => {
        const app = createTestApp();
        server = app.listen(0);
    });

    after(() => server.close());

    it('POST /api/auth/register – missing fields returns 400', async () => {
        const res = await request(server, 'POST', '/api/auth/register', {});
        assert.equal(res.status, 400);
    });

    it('POST /api/auth/register – weak password returns 400', async () => {
        const res = await request(server, 'POST', '/api/auth/register', {
            name: 'Test', email, passwort: 'weak'
        });
        assert.equal(res.status, 400);
    });

    it('POST /api/auth/register – valid registration', async () => {
        const res = await request(server, 'POST', '/api/auth/register', {
            name: 'Tester', email, passwort: 'StrongPass1'
        });
        assert.equal(res.status, 200);
        assert.equal(res.body.erfolg, true);
        assert.ok(res.body.user);
        assert.equal(res.body.user.email, email);
    });

    it('POST /api/auth/register – duplicate email returns 409', async () => {
        const res = await request(server, 'POST', '/api/auth/register', {
            name: 'Tester2', email, passwort: 'StrongPass1'
        });
        assert.equal(res.status, 409);
    });

    it('POST /api/auth/login – wrong password returns 401', async () => {
        const res = await request(server, 'POST', '/api/auth/login', {
            email, passwort: 'WrongPass1'
        });
        assert.equal(res.status, 401);
    });

    it('POST /api/auth/login – correct credentials', async () => {
        const res = await request(server, 'POST', '/api/auth/login', {
            email, passwort: 'StrongPass1'
        });
        assert.equal(res.status, 200);
        assert.equal(res.body.erfolg, true);
    });

    it('GET /api/auth/me – unauthenticated returns null user', async () => {
        const res = await request(server, 'GET', '/api/auth/me');
        assert.equal(res.status, 200);
        assert.equal(res.body.user, null);
    });
});

describe('Categories Route', () => {
    let server;

    before(() => {
        const app = createTestApp();
        server = app.listen(0);
    });

    after(() => server.close());

    it('GET /api/kategorien returns categories with articles', async () => {
        const res = await request(server, 'GET', '/api/kategorien');
        assert.equal(res.status, 200);
        assert.ok(Array.isArray(res.body));
        assert.ok(res.body.length > 0);
        assert.ok(res.body[0].name);
        assert.ok(Array.isArray(res.body[0].artikel));
    });
});

describe('Cart Routes', () => {
    let server;
    let cookie;

    before(() => {
        const app = createTestApp();
        server = app.listen(0);
    });

    after(() => server.close());

    it('GET /api/warenkorb – empty cart', async () => {
        const res = await request(server, 'GET', '/api/warenkorb');
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, []);
        // Save session cookie for next requests
        const setCookie = res.headers['set-cookie'];
        if (setCookie) {
            cookie = setCookie[0].split(';')[0];
        }
    });

    it('POST /api/warenkorb – invalid variante_id returns 400', async () => {
        const res = await request(server, 'POST', '/api/warenkorb', { variante_id: -1 }, cookie);
        assert.equal(res.status, 400);
    });

    it('POST /api/warenkorb – non-existent variante returns 404', async () => {
        const res = await request(server, 'POST', '/api/warenkorb', { variante_id: 999999 }, cookie);
        assert.equal(res.status, 404);
    });
});
