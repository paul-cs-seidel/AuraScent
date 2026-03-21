import { Router, Request, Response } from 'express';
import { db } from '../database';

const router = Router();

function saveAndRespond(req: Request, res: Response, data: unknown): void {
    req.session.save(() => res.json(data));
}

router.get('/', (req: Request, res: Response) => {
    const wk = req.session.warenkorb || [];
    if (!wk.length) return res.json([]);

    const ids = wk.map(item => item.variante_id);
    const placeholders = ids.map(() => '?').join(',');

    const varianten = db.prepare(`
        SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
               ak.konzentration, ak.bild_url, ak.bild_url as artikel_bild_url, ak.artikel_id,
               a.name as artikel_name, a.marke
        FROM artikel_varianten v
        JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
        JOIN artikel a ON a.id = ak.artikel_id
        WHERE v.id IN (${placeholders})
    `).all(...ids) as Array<{ id: number; konzentration_id: number; ml: string; preis: number; bestand: number; konzentration: string; bild_url: string; artikel_bild_url: string; artikel_id: number; artikel_name: string; marke: string }>;

    const variantenMap = new Map(varianten.map(v => [v.id, v]));

    const konzIds = [...new Set(varianten.map(v => v.konzentration_id))];
    let geschwisterMap = new Map<number, Array<{ id: number; ml: string }>>();
    if (konzIds.length) {
        const kPlaceholders = konzIds.map(() => '?').join(',');
        const alleSchwester = db.prepare(
            `SELECT id, ml, konzentration_id FROM artikel_varianten WHERE konzentration_id IN (${kPlaceholders})`
        ).all(...konzIds) as Array<{ id: number; ml: string; konzentration_id: number }>;
        for (const g of alleSchwester) {
            if (!geschwisterMap.has(g.konzentration_id)) geschwisterMap.set(g.konzentration_id, []);
            geschwisterMap.get(g.konzentration_id)!.push({ id: g.id, ml: g.ml });
        }
    }

    const result = wk.map(item => {
        const v = variantenMap.get(item.variante_id);
        if (!v) return null;
        return { ...v, menge: item.menge, geschwister: geschwisterMap.get(v.konzentration_id) || [] };
    }).filter(Boolean);

    res.json(result);
});

router.post('/', (req: Request, res: Response) => {
    const { variante_id, menge } = req.body;
    if (!Number.isInteger(variante_id) || variante_id < 1)
        return res.status(400).json({ fehler: 'variante_id erforderlich' });

    const variante = db.prepare('SELECT * FROM artikel_varianten WHERE id = ?').get(variante_id);
    if (!variante) return res.status(404).json({ fehler: 'Variante nicht gefunden' });

    const parsedMenge = parseInt(menge);
    const addMenge = Number.isInteger(parsedMenge) ? Math.max(1, Math.min(10, parsedMenge)) : 1;
    const wk = req.session.warenkorb || [];
    const ex = wk.find(i => i.variante_id === variante_id);
    if (ex) {
        ex.menge = Math.min(10, ex.menge + addMenge);
    } else {
        wk.push({ variante_id, menge: addMenge });
    }
    req.session.warenkorb = wk;
    saveAndRespond(req, res, { erfolg: true });
});

router.patch('/', (req: Request, res: Response) => {
    const { variante_id, delta } = req.body;
    if (!Number.isInteger(variante_id) || !Number.isInteger(delta) || Math.abs(delta) > 10)
        return res.status(400).json({ fehler: 'Ungültige Parameter' });
    const wk = req.session.warenkorb || [];
    const item = wk.find(i => i.variante_id === variante_id);
    if (item) {
        item.menge = Math.max(1, Math.min(10, item.menge + delta));
        req.session.warenkorb = wk;
    }
    saveAndRespond(req, res, { erfolg: true });
});

router.put('/variante', (req: Request, res: Response) => {
    const { variante_id, neue_variante_id } = req.body;
    if (!variante_id || !neue_variante_id)
        return res.status(400).json({ fehler: 'variante_id und neue_variante_id erforderlich' });

    const neueVariante = db.prepare('SELECT id FROM artikel_varianten WHERE id = ?').get(neue_variante_id);
    if (!neueVariante) return res.status(404).json({ fehler: 'Neue Variante nicht gefunden' });

    const wk = req.session.warenkorb || [];
    const item = wk.find(i => i.variante_id === variante_id);
    const existing = wk.find(i => i.variante_id === neue_variante_id);

    if (item && existing && item !== existing) {
        existing.menge = Math.min(10, existing.menge + item.menge);
        req.session.warenkorb = wk.filter(i => i.variante_id !== variante_id);
    } else if (item) {
        item.variante_id = neue_variante_id;
        req.session.warenkorb = wk;
    }
    saveAndRespond(req, res, { erfolg: true });
});

router.delete('/:variante_id', (req: Request, res: Response) => {
    const vid = parseInt(req.params.variante_id);
    if (!Number.isInteger(vid) || vid < 1) return res.status(400).json({ fehler: 'Ungültige ID' });
    req.session.warenkorb = (req.session.warenkorb || []).filter(i => i.variante_id !== vid);
    saveAndRespond(req, res, { erfolg: true });
});

export default router;
