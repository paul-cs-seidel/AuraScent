import { Hono } from 'hono';
import { istEingeloggt } from '../lib/authMiddleware.js';

const user = new Hono();
user.use('*', istEingeloggt);

// GET /api/user/bestellungen/meine
user.get('/bestellungen/meine', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    const { results: bestellungen } = await DB.prepare(
        'SELECT * FROM bestellungen WHERE user_id = ? ORDER BY id DESC LIMIT 50'
    ).bind(session.get('userId')).all();

    if (!bestellungen.length) return c.json([]);

    const bIds = bestellungen.map(b => b.id);
    const placeholders = bIds.map(() => '?').join(',');
    const { results: alleArtikel } = await DB.prepare(
        `SELECT * FROM bestellung_artikel WHERE bestellung_id IN (${placeholders})`
    ).bind(...bIds).all();

    const artikelMap = new Map();
    for (const a of alleArtikel) {
        if (!artikelMap.has(a.bestellung_id)) artikelMap.set(a.bestellung_id, []);
        artikelMap.get(a.bestellung_id).push(a);
    }

    return c.json(bestellungen.map(b => ({
        ...b,
        artikel: artikelMap.get(b.id) || []
    })));
});

// GET /api/user/wishlist
user.get('/wishlist', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    const { results: wishItems } = await DB.prepare(`
        SELECT a.*, w.id as wishlist_id
        FROM wishlist w
        JOIN artikel a ON a.id = w.artikel_id
        WHERE w.user_id = ?
    `).bind(session.get('userId')).all();

    if (!wishItems.length) return c.json([]);

    const artikelIds = wishItems.map(a => a.id);
    const placeholders = artikelIds.map(() => '?').join(',');

    const { results: alleKonz } = await DB.prepare(
        `SELECT * FROM artikel_konzentrationen WHERE artikel_id IN (${placeholders}) ORDER BY CASE konzentration
            WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
            WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`
    ).bind(...artikelIds).all();

    const konzMap = new Map();
    const konzIds = [];
    for (const kz of alleKonz) {
        if (!konzMap.has(kz.artikel_id)) konzMap.set(kz.artikel_id, []);
        konzMap.get(kz.artikel_id).push(kz);
        konzIds.push(kz.id);
    }

    let variantenMap = new Map();
    if (konzIds.length) {
        const vPlaceholders = konzIds.map(() => '?').join(',');
        const { results: alleVarianten } = await DB.prepare(
            `SELECT * FROM artikel_varianten WHERE konzentration_id IN (${vPlaceholders})`
        ).bind(...konzIds).all();
        for (const v of alleVarianten) {
            if (!variantenMap.has(v.konzentration_id)) variantenMap.set(v.konzentration_id, []);
            variantenMap.get(v.konzentration_id).push(v);
        }
    }

    const items = wishItems.map(a => {
        const konzList = konzMap.get(a.id) || [];
        const firstKonz = konzList[0] || {};
        const varianten = [];
        for (const kz of konzList) {
            const vars = variantenMap.get(kz.id) || [];
            for (const v of vars) {
                varianten.push({ ...v, konzentration: kz.konzentration, bild_url: kz.bild_url });
            }
        }
        return {
            ...a,
            beschreibung: firstKonz.beschreibung || '',
            bild_url: firstKonz.bild_url || null,
            konzentrationen: konzList.map(kz => kz.konzentration),
            preis: varianten.length ? Math.min(...varianten.map(v => v.preis)) : 0
        };
    });

    return c.json(items);
});

// POST /api/user/wishlist (toggle)
user.post('/wishlist', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    const body = await c.req.json().catch(() => ({}));
    const { artikel_id } = body;
    if (!Number.isInteger(artikel_id) || artikel_id < 1)
        return c.json({ fehler: 'Ungültige Artikel-ID' }, 400);

    const userId = session.get('userId');
    const exists = await DB.prepare('SELECT id FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .bind(userId, artikel_id).first();
    if (exists) {
        await DB.prepare('DELETE FROM wishlist WHERE id = ?').bind(exists.id).run();
        return c.json({ erfolg: true, aktion: 'entfernt' });
    } else {
        const artikel = await DB.prepare('SELECT id FROM artikel WHERE id = ?').bind(artikel_id).first();
        if (!artikel) return c.json({ fehler: 'Artikel nicht gefunden' }, 404);
        await DB.prepare('INSERT INTO wishlist (user_id,artikel_id) VALUES (?,?)').bind(userId, artikel_id).run();
        return c.json({ erfolg: true, aktion: 'hinzugefügt' });
    }
});

// DELETE /api/user/wishlist/:id
user.delete('/wishlist/:id', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    await DB.prepare('DELETE FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .bind(session.get('userId'), id).run();
    return c.json({ erfolg: true });
});

export default user;
