import { Router, Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { db } from '../database';
import { istAdmin } from '../middleware/authMiddleware';
import { invalidateCache } from './categoriesRoutes';

const router = Router();

router.use(istAdmin);

function handleValidationErrors(req: Request, res: Response, next: NextFunction): void {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ fehler: errors.array()[0].msg });
        return;
    }
    next();
}

router.get('/artikel', (_req: Request, res: Response) => {
    const artikel = db.prepare(`
        SELECT a.*, k.name as kategorie_name,
               (SELECT COUNT(*) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as varianten_count,
               (SELECT MIN(v.preis) FROM artikel_varianten v JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id WHERE ak.artikel_id = a.id) as preis
        FROM artikel a
        JOIN kategorien k ON k.id = a.kategorie_id
        ORDER BY a.kategorie_id, a.sort_order, a.id
    `).all();
    res.json(artikel);
});

router.put('/artikel/reorder', (req: Request, res: Response) => {
    const { order } = req.body;
    if (!Array.isArray(order)) return res.status(400).json({ fehler: 'order muss ein Array sein' });
    const stmt = db.prepare('UPDATE artikel SET sort_order = ? WHERE id = ?');
    const run = db.transaction((items: Array<{ id: number; sort_order: number }>) => {
        for (const item of items) {
            if (!Number.isInteger(item.id) || item.id < 1) continue;
            if (!Number.isInteger(item.sort_order)) continue;
            stmt.run(item.sort_order, item.id);
        }
    });
    run(order);
    invalidateCache();
    res.json({ erfolg: true });
});

router.get('/artikel/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const a = db.prepare('SELECT a.*, k.name as kategorie_name FROM artikel a JOIN kategorien k ON k.id = a.kategorie_id WHERE a.id = ?').get(id) as Record<string, unknown> | undefined;
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    const konzentrationen = db.prepare(`SELECT * FROM artikel_konzentrationen WHERE artikel_id = ? ORDER BY CASE konzentration
        WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
        WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`).all(id) as Array<Record<string, unknown>>;
    for (const k of konzentrationen) {
        k.varianten = db.prepare('SELECT * FROM artikel_varianten WHERE konzentration_id = ? ORDER BY id').all(k.id as number);
    }
    res.json({ ...a, konzentrationen });
});

router.put('/artikel/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { name, marke, duftfamilie, geschlecht } = req.body;
    if (name && (typeof name !== 'string' || name.length > 255))
        return res.status(400).json({ fehler: 'Ungültiger Name' });
    const a = db.prepare('SELECT id FROM artikel WHERE id = ?').get(id);
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    db.prepare(`UPDATE artikel SET
        name = COALESCE(?, name),
        marke = COALESCE(?, marke),
        duftfamilie = COALESCE(?, duftfamilie),
        geschlecht = COALESCE(?, geschlecht)
        WHERE id = ?`
    ).run(name || null, marke ?? null, duftfamilie ?? null, geschlecht || null, id);
    invalidateCache();
    res.json({ erfolg: true });
});

router.post('/artikel', [
    body('kategorie_id').isInt({ min: 1 }).withMessage('kategorie_id erforderlich'),
    body('name').trim().escape().isLength({ min: 1, max: 255 }).withMessage('Name erforderlich (max. 255 Zeichen)'),
    body('marke').optional().trim().escape().isLength({ max: 255 }),
    body('duftfamilie').optional().trim().escape().isLength({ max: 255 }),
    body('geschlecht').optional().isIn(['Herren', 'Damen', 'Unisex']).withMessage('Ungültiges Geschlecht'),
], handleValidationErrors, (req: Request, res: Response) => {
    const { kategorie_id, name, marke, duftfamilie, geschlecht } = req.body;

    const kat = db.prepare('SELECT id FROM kategorien WHERE id = ?').get(kategorie_id);
    if (!kat) return res.status(404).json({ fehler: 'Kategorie nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel (kategorie_id,name,marke,duftfamilie,geschlecht) VALUES (?,?,?,?,?)'
        ).run(kategorie_id, name, marke || '', duftfamilie || '', geschlecht || 'Unisex');
        invalidateCache();
        res.json({ erfolg: true, id });
    } catch {
        res.status(500).json({ fehler: 'Artikel konnte nicht erstellt werden.' });
    }
});

router.delete('/artikel/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel WHERE id = ?').run(id);
    invalidateCache();
    res.json({ erfolg: true });
});

router.post('/konzentrationen', [
    body('artikel_id').isInt({ min: 1 }).withMessage('artikel_id erforderlich'),
    body('konzentration').trim().escape().notEmpty().withMessage('konzentration erforderlich'),
    body('beschreibung').optional().trim().escape(),
    body('kopfnoten').optional().trim().escape(),
    body('herznoten').optional().trim().escape(),
    body('basisnoten').optional().trim().escape(),
    body('bild_url').optional().trim(),
], handleValidationErrors, (req: Request, res: Response) => {
    const { artikel_id, konzentration, beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = req.body;
    const a = db.prepare('SELECT id FROM artikel WHERE id = ?').get(artikel_id);
    if (!a) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel_konzentrationen (artikel_id,konzentration,beschreibung,kopfnoten,herznoten,basisnoten,bild_url) VALUES (?,?,?,?,?,?,?)'
        ).run(artikel_id, konzentration, beschreibung || '', kopfnoten || '', herznoten || '', basisnoten || '', bild_url || null);
        invalidateCache();
        res.json({ erfolg: true, id });
    } catch (err: unknown) {
        if (err instanceof Error && err.message?.includes('UNIQUE')) return res.status(409).json({ fehler: 'Konzentration existiert bereits' });
        res.status(500).json({ fehler: 'Konzentration konnte nicht erstellt werden.' });
    }
});

router.put('/konzentrationen/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { beschreibung, kopfnoten, herznoten, basisnoten, bild_url } = req.body;
    const k = db.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').get(id);
    if (!k) return res.status(404).json({ fehler: 'Konzentration nicht gefunden' });

    db.prepare(`UPDATE artikel_konzentrationen SET
        beschreibung = ?, kopfnoten = ?, herznoten = ?, basisnoten = ?, bild_url = ?
        WHERE id = ?`
    ).run(
        (beschreibung ?? '').trim(),
        (kopfnoten ?? '').trim(),
        (herznoten ?? '').trim(),
        (basisnoten ?? '').trim(),
        (bild_url ?? '').trim() || null,
        id
    );
    invalidateCache();
    res.json({ erfolg: true });
});

router.delete('/konzentrationen/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel_konzentrationen WHERE id = ?').run(id);
    invalidateCache();
    res.json({ erfolg: true });
});

router.post('/varianten', (req: Request, res: Response) => {
    const { konzentration_id, ml, preis } = req.body;
    if (!konzentration_id || !ml || typeof preis !== 'number' || preis <= 0)
        return res.status(400).json({ fehler: 'konzentration_id, ml und preis erforderlich' });
    const k = db.prepare('SELECT id FROM artikel_konzentrationen WHERE id = ?').get(konzentration_id);
    if (!k) return res.status(404).json({ fehler: 'Konzentration nicht gefunden' });

    try {
        const { lastInsertRowid: id } = db.prepare(
            'INSERT INTO artikel_varianten (konzentration_id,ml,preis,bestand) VALUES (?,?,?,?)'
        ).run(konzentration_id, ml, preis, 10);
        invalidateCache();
        res.json({ erfolg: true, id });
    } catch (err: unknown) {
        if (err instanceof Error && err.message?.includes('UNIQUE')) return res.status(409).json({ fehler: 'ml-Variante existiert bereits' });
        res.status(500).json({ fehler: 'Variante konnte nicht erstellt werden.' });
    }
});

router.put('/varianten/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    const { preis, bestand } = req.body;
    const v = db.prepare('SELECT id FROM artikel_varianten WHERE id = ?').get(id);
    if (!v) return res.status(404).json({ fehler: 'Variante nicht gefunden' });

    if (preis !== undefined) {
        if (typeof preis !== 'number' || preis <= 0 || preis > 99999) return res.status(400).json({ fehler: 'Ungültiger Preis' });
        db.prepare('UPDATE artikel_varianten SET preis = ? WHERE id = ?').run(preis, id);
    }
    if (bestand !== undefined) {
        if (!Number.isInteger(bestand) || bestand < 0 || bestand > 99999) return res.status(400).json({ fehler: 'Ungültiger Bestand' });
        db.prepare('UPDATE artikel_varianten SET bestand = ? WHERE id = ?').run(bestand, id);
    }
    invalidateCache();
    res.json({ erfolg: true });
});

router.delete('/varianten/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM artikel_varianten WHERE id = ?').run(id);
    invalidateCache();
    res.json({ erfolg: true });
});

router.get('/kategorien', (_req: Request, res: Response) => {
    res.json(db.prepare('SELECT * FROM kategorien').all());
});

router.get('/users', (_req: Request, res: Response) => {
    res.json(db.prepare('SELECT id,name,email,rolle,erstellt_am FROM users').all());
});

router.get('/bestellungen', (req: Request, res: Response) => {
    const limit = Math.min(Math.max(parseInt(req.query.limit as string) || 50, 1), 200);
    const offset = Math.max(parseInt(req.query.offset as string) || 0, 0);
    const bestellungen = db.prepare(`
        SELECT b.*, u.name as user_name, u.email as user_email
        FROM bestellungen b
        LEFT JOIN users u ON u.id = b.user_id
        ORDER BY b.id DESC
        LIMIT ? OFFSET ?
    `).all(limit, offset) as Array<Record<string, unknown>>;
    const total = (db.prepare('SELECT COUNT(*) as c FROM bestellungen').get() as { c: number }).c;
    res.json({
        bestellungen: bestellungen.map(b => ({
            ...b,
            artikel: db.prepare('SELECT * FROM bestellung_artikel WHERE bestellung_id = ?').all(b.id as number)
        })),
        total,
        limit,
        offset
    });
});

export default router;
