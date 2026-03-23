import { Router, Request, Response } from 'express';
import { db } from '../database';
import { istEingeloggt } from '../middleware/authMiddleware';

const router = Router();

router.get('/bestellungen/meine', istEingeloggt, (req: Request, res: Response) => {
    const bestellungen = db.prepare(
        'SELECT * FROM bestellungen WHERE user_id = ? ORDER BY id DESC LIMIT 50'
    ).all(req.session.userId!) as Array<Record<string, unknown>>;

    if (!bestellungen.length) return res.json([]);

    const bIds = bestellungen.map(b => b.id as number);
    const placeholders = bIds.map(() => '?').join(',');
    const alleArtikel = db.prepare(
        `SELECT * FROM bestellung_artikel WHERE bestellung_id IN (${placeholders})`
    ).all(...bIds) as Array<Record<string, unknown>>;

    const artikelMap = new Map<number, Array<Record<string, unknown>>>();
    for (const a of alleArtikel) {
        const bid = a.bestellung_id as number;
        if (!artikelMap.has(bid)) artikelMap.set(bid, []);
        artikelMap.get(bid)!.push(a);
    }

    res.json(bestellungen.map(b => ({
        ...b,
        artikel: artikelMap.get(b.id as number) || []
    })));
});

router.get('/wishlist', istEingeloggt, (req: Request, res: Response) => {
    const wishItems = db.prepare(`
        SELECT a.*, w.id as wishlist_id
        FROM wishlist w
        JOIN artikel a ON a.id = w.artikel_id
        WHERE w.user_id = ?
    `).all(req.session.userId!) as Array<Record<string, unknown>>;

    if (!wishItems.length) return res.json([]);

    const artikelIds = wishItems.map(a => a.id as number);
    const placeholders = artikelIds.map(() => '?').join(',');

    const alleKonz = db.prepare(
        `SELECT * FROM artikel_konzentrationen WHERE artikel_id IN (${placeholders}) ORDER BY CASE konzentration
            WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
            WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END`
    ).all(...artikelIds) as Array<Record<string, unknown>>;

    const konzMap = new Map<number, Array<Record<string, unknown>>>();
    const konzIds: number[] = [];
    for (const kz of alleKonz) {
        const aid = kz.artikel_id as number;
        if (!konzMap.has(aid)) konzMap.set(aid, []);
        konzMap.get(aid)!.push(kz);
        konzIds.push(kz.id as number);
    }

    const variantenMap = new Map<number, Array<Record<string, unknown>>>();
    if (konzIds.length) {
        const vPlaceholders = konzIds.map(() => '?').join(',');
        const alleVarianten = db.prepare(
            `SELECT * FROM artikel_varianten WHERE konzentration_id IN (${vPlaceholders})`
        ).all(...konzIds) as Array<Record<string, unknown>>;
        for (const v of alleVarianten) {
            const kid = v.konzentration_id as number;
            if (!variantenMap.has(kid)) variantenMap.set(kid, []);
            variantenMap.get(kid)!.push(v);
        }
    }

    const items = wishItems.map(a => {
        const konzList = konzMap.get(a.id as number) || [];
        const firstKonz = konzList[0] || {} as Record<string, unknown>;
        const varianten: Array<Record<string, unknown>> = [];
        for (const kz of konzList) {
            const vars = variantenMap.get(kz.id as number) || [];
            for (const v of vars) {
                varianten.push({ ...v, konzentration: kz.konzentration, bild_url: kz.bild_url });
            }
        }
        return {
            ...a,
            beschreibung: firstKonz.beschreibung || '',
            bild_url: firstKonz.bild_url || null,
            konzentrationen: konzList.map(kz => kz.konzentration as string),
            preis: varianten.length ? Math.min(...varianten.map(v => v.preis as number)) : 0
        };
    });

    res.json(items);
});

router.post('/wishlist', istEingeloggt, (req: Request, res: Response) => {
    const { artikel_id } = req.body;
    if (!Number.isInteger(artikel_id) || artikel_id < 1)
        return res.status(400).json({ fehler: 'Ungültige Artikel-ID' });

    const exists = db.prepare('SELECT id FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .get(req.session.userId!, artikel_id) as { id: number } | undefined;
    if (exists) {
        db.prepare('DELETE FROM wishlist WHERE id = ?').run(exists.id);
        res.json({ erfolg: true, aktion: 'entfernt' });
    } else {
        const artikel = db.prepare('SELECT id FROM artikel WHERE id = ?').get(artikel_id);
        if (!artikel) return res.status(404).json({ fehler: 'Artikel nicht gefunden' });
        db.prepare('INSERT INTO wishlist (user_id,artikel_id) VALUES (?,?)').run(req.session.userId!, artikel_id);
        res.json({ erfolg: true, aktion: 'hinzugefügt' });
    }
});

router.delete('/wishlist/:id', istEingeloggt, (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    db.prepare('DELETE FROM wishlist WHERE user_id = ? AND artikel_id = ?')
        .run(req.session.userId!, id);
    res.json({ erfolg: true });
});

export default router;
