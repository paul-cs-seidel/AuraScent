import { Hono } from 'hono';
import validator from 'validator';
import { istAdmin } from '../lib/authMiddleware.js';

const admin = new Hono();
admin.use('*', istAdmin);

// Alle Artikel (mit Varianten-Anzahl und Min-Preis)
admin.get('/artikel', async (c) => {
    const { results } = await c.env.DB.prepare(`
        SELECT a.*, k.name as kategorie_name,
               (SELECT COUNT(*) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as varianten_count,
               (SELECT MIN(v.preis) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as preis
        FROM artikel a
        JOIN kategorien k ON k.id = a.kategorie_id
        ORDER BY a.kategorie_id, a.sort_order, a.id
    `).all();
    return c.json(results);
});

// Reihenfolge ändern
admin.put('/artikel/reorder', async (c) => {
    const DB = c.env.DB;
    const body = await c.req.json().catch(() => ({}));
    const { order } = body;
    if (!Array.isArray(order)) return c.json({ fehler: 'order muss ein Array sein' }, 400);

    const updates = order
        .filter(item => Number.isInteger(item.id) && item.id >= 1 && Number.isInteger(item.sort_order))
        .map(item => DB.prepare('UPDATE artikel SET sort_order = ? WHERE id = ?').bind(item.sort_order, item.id));

    if (updates.length) await DB.batch(updates);
    return c.json({ erfolg: true });
});

// Einzelnen Artikel mit Konzentrationen + Varianten
admin.get('/artikel/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    const a = await DB.prepare('SELECT a.*, k.name as kategorie_name FROM artikel a JOIN kategorien k ON k.id = a.kategorie_id WHERE a.id = ?').bind(id).first();
    if (!a) return c.json({ fehler: 'Artikel nicht gefunden' }, 404);

    const { results: konzentrationen } = await DB.prepare(`SELECT * FROM artikel_konzentrationen WHERE artikel_id = ? ORDER BY CASE konzentration
        WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
        WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`).bind(id).all();
    for (const k of konzentrationen) {
        const { results } = await DB.prepare('SELECT * FROM artikel_varianten WHERE konzentration_id = ? ORDER BY id').bind(k.id).all();
        k.varianten = results;
    }
    return c.json({ ...a, konzentrationen });
});

// Artikel Grunddaten bearbeiten
admin.put('/artikel/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    const body = await c.req.json().catch(() => ({}));
    const { name, marke, duftfamilie, geschlecht } = body;
    if (name && (typeof name !== 'string' || name.length > 255))
        return c.json({ fehler: 'Ungültiger Name' }, 400);
    const a = await DB.prepare('SELECT id FROM artikel WHERE id = ?').bind(id).first();
    if (!a) return c.json({ fehler: 'Artikel nicht gefunden' }, 404);

    await DB.prepare(`UPDATE artikel SET
        name = COALESCE(?, name),
        marke = COALESCE(?, marke),
        duftfamilie = COALESCE(?, duftfamilie),
        geschlecht = COALESCE(?, geschlecht)
        WHERE id = ?`
    ).bind(name || null, marke ?? null, duftfamilie ?? null, geschlecht || null, id).run();
    return c.json({ erfolg: true });
});

// Artikel anlegen (nur Grunddaten – Konzentrationen + Varianten über Detail-View)
admin.post('/artikel', async (c) => {
    const DB = c.env.DB;
    const body = await c.req.json().catch(() => ({}));
    let { kategorie_id, name, marke, duftfamilie, geschlecht } = body;

    if (!Number.isInteger(kategorie_id) || kategorie_id < 1)
        return c.json({ fehler: 'kategorie_id erforderlich' }, 400);
    name = typeof name === 'string' ? validator.escape(name.trim()) : '';
    if (!name || name.length > 255)
        return c.json({ fehler: 'Name erforderlich (max. 255 Zeichen)' }, 400);
    marke = typeof marke === 'string' ? validator.escape(marke.trim()).slice(0, 255) : '';
    duftfamilie = typeof duftfamilie === 'string' ? validator.escape(duftfamilie.trim()).slice(0, 255) : '';
    if (geschlecht !== undefined && !['Herren', 'Damen', 'Unisex'].includes(geschlecht))
        return c.json({ fehler: 'Ungültiges Geschlecht' }, 400);

    const kat = await DB.prepare('SELECT id FROM kategorien WHERE id = ?').bind(kategorie_id).first();
    if (!kat) return c.json({ fehler: 'Kategorie nicht gefunden' }, 404);

    try {
        const { meta } = await DB.prepare(
            'INSERT INTO artikel (kategorie_id,name,marke,duftfamilie,geschlecht) VALUES (?,?,?,?,?)'
        ).bind(kategorie_id, name, marke || '', duftfamilie || '', geschlecht || 'Unisex').run();
        return c.json({ erfolg: true, id: meta.last_row_id });
    } catch {
        return c.json({ fehler: 'Artikel konnte nicht erstellt werden.' }, 500);
    }
});

// Artikel löschen (CASCADE löscht Varianten)
admin.delete('/artikel/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    await DB.prepare('DELETE FROM artikel WHERE id = ?').bind(id).run();
    return c.json({ erfolg: true });
});

// ── KONZENTRATIONEN ───────────────────────────────────────────

admin.post('/konzentrationen', async (c) => {
    const DB = c.env.DB;
    const body = await c.req.json().catch(() => ({}));
    let { artikel_id, konzentration, beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = body;

    if (!Number.isInteger(artikel_id) || artikel_id < 1)
        return c.json({ fehler: 'artikel_id erforderlich' }, 400);
    konzentration = typeof konzentration === 'string' ? validator.escape(konzentration.trim()) : '';
    if (!konzentration) return c.json({ fehler: 'konzentration erforderlich' }, 400);
    beschreibung = typeof beschreibung === 'string' ? validator.escape(beschreibung.trim()) : '';
    kopfnoten = typeof kopfnoten === 'string' ? validator.escape(kopfnoten.trim()) : '';
    herznoten = typeof herznoten === 'string' ? validator.escape(herznoten.trim()) : '';
    basisnoten = typeof basisnoten === 'string' ? validator.escape(basisnoten.trim()) : '';
    bild_url = typeof bild_url === 'string' ? bild_url.trim() : '';

    const a = await DB.prepare('SELECT id FROM artikel WHERE id = ?').bind(artikel_id).first();
    if (!a) return c.json({ fehler: 'Artikel nicht gefunden' }, 404);

    try {
        const { meta } = await DB.prepare(
            'INSERT INTO artikel_konzentrationen (artikel_id,konzentration,beschreibung,kopfnoten,herznoten,basisnoten,bild_url) VALUES (?,?,?,?,?,?,?)'
        ).bind(artikel_id, konzentration, beschreibung || '', kopfnoten || '', herznoten || '', basisnoten || '', bild_url || null).run();
        return c.json({ erfolg: true, id: meta.last_row_id });
    } catch (err) {
        if (err.message?.includes('UNIQUE')) return c.json({ fehler: 'Konzentration existiert bereits' }, 409);
        return c.json({ fehler: 'Konzentration konnte nicht erstellt werden.' }, 500);
    }
});

admin.put('/konzentrationen/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    const body = await c.req.json().catch(() => ({}));
    const { beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = body;
    const k = await DB.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').bind(id).first();
    if (!k) return c.json({ fehler: 'Konzentration nicht gefunden' }, 404);

    await DB.prepare(`UPDATE artikel_konzentrationen SET
        beschreibung = ?, kopfnoten = ?, herznoten = ?, basisnoten = ?, bild_url = ?
        WHERE id = ?`
    ).bind(
        (beschreibung ?? '').trim(),
        (kopfnoten ?? '').trim(),
        (herznoten ?? '').trim(),
        (basisnoten ?? '').trim(),
        (bild_url ?? '').trim() || null,
        id
    ).run();
    return c.json({ erfolg: true });
});

admin.delete('/konzentrationen/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    await DB.prepare('DELETE FROM artikel_konzentrationen WHERE id = ?').bind(id).run();
    return c.json({ erfolg: true });
});

// ── VARIANTEN ─────────────────────────────────────────────────

admin.post('/varianten', async (c) => {
    const DB = c.env.DB;
    const body = await c.req.json().catch(() => ({}));
    const { konzentration_id, ml, preis } = body;
    if (!konzentration_id || !ml || typeof preis !== 'number' || preis <= 0)
        return c.json({ fehler: 'konzentration_id, ml und preis erforderlich' }, 400);
    const k = await DB.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').bind(konzentration_id).first();
    if (!k) return c.json({ fehler: 'Konzentration nicht gefunden' }, 404);

    try {
        const { meta } = await DB.prepare(
            'INSERT INTO artikel_varianten (konzentration_id,ml,preis,bestand) VALUES (?,?,?,?)'
        ).bind(konzentration_id, ml, preis, 10).run();
        return c.json({ erfolg: true, id: meta.last_row_id });
    } catch (err) {
        if (err.message?.includes('UNIQUE')) return c.json({ fehler: 'ml-Variante existiert bereits' }, 409);
        return c.json({ fehler: 'Variante konnte nicht erstellt werden.' }, 500);
    }
});

admin.put('/varianten/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    const body = await c.req.json().catch(() => ({}));
    const { preis, bestand } = body;
    const v = await DB.prepare('SELECT id FROM artikel_varianten WHERE id = ?').bind(id).first();
    if (!v) return c.json({ fehler: 'Variante nicht gefunden' }, 404);

    if (preis !== undefined) {
        if (typeof preis !== 'number' || preis <= 0 || preis > 99999) return c.json({ fehler: 'Ungültiger Preis' }, 400);
        await DB.prepare('UPDATE artikel_varianten SET preis = ? WHERE id = ?').bind(preis, id).run();
    }
    if (bestand !== undefined) {
        if (!Number.isInteger(bestand) || bestand < 0 || bestand > 99999) return c.json({ fehler: 'Ungültiger Bestand' }, 400);
        await DB.prepare('UPDATE artikel_varianten SET bestand = ? WHERE id = ?').bind(bestand, id).run();
    }
    return c.json({ erfolg: true });
});

admin.delete('/varianten/:id', async (c) => {
    const DB = c.env.DB;
    const id = parseInt(c.req.param('id'));
    if (!Number.isInteger(id) || id < 1) return c.json({ fehler: 'Ungültige ID' }, 400);
    await DB.prepare('DELETE FROM artikel_varianten WHERE id = ?').bind(id).run();
    return c.json({ erfolg: true });
});

// Kategorien
admin.get('/kategorien', async (c) => {
    const { results } = await c.env.DB.prepare('SELECT * FROM kategorien').all();
    return c.json(results);
});

// Nutzer
admin.get('/users', async (c) => {
    const { results } = await c.env.DB.prepare('SELECT id,name,email,rolle,erstellt_am FROM users').all();
    return c.json(results);
});

// Alle Bestellungen
admin.get('/bestellungen', async (c) => {
    const DB = c.env.DB;
    const limit = Math.min(Math.max(parseInt(c.req.query('limit')) || 50, 1), 200);
    const offset = Math.max(parseInt(c.req.query('offset')) || 0, 0);
    const { results: bestellungen } = await DB.prepare(`
        SELECT b.*, u.name as user_name, u.email as user_email
        FROM bestellungen b
        LEFT JOIN users u ON u.id = b.user_id
        ORDER BY b.id DESC
        LIMIT ? OFFSET ?
    `).bind(limit, offset).all();
    const total = (await DB.prepare('SELECT COUNT(*) as c FROM bestellungen').first()).c;

    const bestellungenMitArtikel = await Promise.all(bestellungen.map(async b => {
        const { results } = await DB.prepare('SELECT * FROM bestellung_artikel WHERE bestellung_id = ?').bind(b.id).all();
        return { ...b, artikel: results };
    }));

    return c.json({ bestellungen: bestellungenMitArtikel, total, limit, offset });
});

export default admin;
