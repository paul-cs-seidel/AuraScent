import { Router, Request, Response } from 'express';
import { db } from '../database';

const router = Router();

interface Position {
    v: { id: number; konzentration_id: number; ml: string; preis: number; bestand: number; konzentration: string; artikel_name: string };
    menge: number;
}

router.post('/', (req: Request, res: Response) => {
    const wk = req.session.warenkorb || [];
    if (!wk.length)
        return res.status(400).json({ erfolg: false, meldung: 'Warenkorb ist leer!' });

    try {
        let gesamt = 0;
        const positionen: Position[] = wk.map(item => {
            const v = db.prepare(`
                SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
                       ak.konzentration, a.name as artikel_name
                FROM artikel_varianten v
                JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
                JOIN artikel a ON a.id = ak.artikel_id
                WHERE v.id = ?
            `).get(item.variante_id) as Position['v'] | undefined;
            if (!v) return null!;
            gesamt += v.preis * item.menge;
            return { v, menge: item.menge };
        }).filter(Boolean);

        if (!positionen.length)
            return res.status(400).json({ erfolg: false, meldung: 'Keine gültigen Artikel im Warenkorb.' });

        const bestellen = db.transaction(() => {
            const updateBestand = db.prepare(
                'UPDATE artikel_varianten SET bestand = bestand - ? WHERE id = ? AND bestand >= ?'
            );
            for (const p of positionen) {
                const result = updateBestand.run(p.menge, p.v.id, p.menge);
                if (!result.changes) {
                    throw new Error(`"${p.v.artikel_name}" ist nicht mehr in ausreichender Menge verfügbar.`);
                }
            }

            const userId = req.session.userId || null;
            const { lastInsertRowid: bid } = db.prepare(
                'INSERT INTO bestellungen (user_id,datum,gesamt) VALUES (?,?,?)'
            ).run(userId, new Date().toISOString().split('T')[0], gesamt);

            const ins = db.prepare(
                'INSERT INTO bestellung_artikel (bestellung_id,variante_id,artikel_name,konzentration,ml,preis,menge) VALUES (?,?,?,?,?,?,?)'
            );
            for (const p of positionen) {
                ins.run(bid, p.v.id, p.v.artikel_name, p.v.konzentration, p.v.ml, p.v.preis, p.menge);
            }

            return bid;
        });

        const bid = bestellen();
        req.session.warenkorb = [];
        req.session.save(() => res.json({ erfolg: true, bestellungId: Number(bid) }));
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Bestellung fehlgeschlagen.';
        res.status(409).json({ erfolg: false, meldung: message });
    }
});

export default router;
