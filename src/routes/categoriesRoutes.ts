import { Router, Request, Response } from 'express';
import { db } from '../database';

const router = Router();

let cache: unknown = null;
let cacheTime = 0;
const CACHE_TTL = 30000;

router.get('/', (_req: Request, res: Response) => {
    const now = Date.now();
    if (cache && (now - cacheTime) < CACHE_TTL) {
        return res.json(cache);
    }

    const kats = db.prepare('SELECT * FROM kategorien').all() as Array<Record<string, unknown>>;

    const alleArtikel = db.prepare('SELECT * FROM artikel ORDER BY kategorie_id, sort_order, id').all() as Array<Record<string, unknown>>;
    const alleKonz = db.prepare(`
        SELECT ak.*, a.kategorie_id
        FROM artikel_konzentrationen ak
        JOIN artikel a ON a.id = ak.artikel_id
        ORDER BY ak.artikel_id, CASE ak.konzentration
            WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
            WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END
    `).all() as Array<Record<string, unknown>>;
    const alleVarianten = db.prepare(`
        SELECT v.*, ak.artikel_id, ak.konzentration
        FROM artikel_varianten v
        JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
        ORDER BY v.konzentration_id, v.id
    `).all() as Array<Record<string, unknown>>;

    const variantenMap = new Map<number, Array<Record<string, unknown>>>();
    for (const v of alleVarianten) {
        const kid = v.konzentration_id as number;
        if (!variantenMap.has(kid)) variantenMap.set(kid, []);
        variantenMap.get(kid)!.push(v);
    }

    const konzMap = new Map<number, Array<Record<string, unknown>>>();
    for (const kz of alleKonz) {
        const aid = kz.artikel_id as number;
        if (!konzMap.has(aid)) konzMap.set(aid, []);
        konzMap.get(aid)!.push(kz);
    }

    const artikelMap = new Map<number, Array<Record<string, unknown>>>();
    for (const a of alleArtikel) {
        const kid = a.kategorie_id as number;
        if (!artikelMap.has(kid)) artikelMap.set(kid, []);
        artikelMap.get(kid)!.push(a);
    }

    const result = kats.map(k => {
        const artikelRows = artikelMap.get(k.id as number) || [];
        const artikel = artikelRows.map(a => {
            const konzList = konzMap.get(a.id as number) || [];
            const firstKonz = konzList[0] || {} as Record<string, unknown>;

            const varianten: Array<Record<string, unknown>> = [];
            const konz_details: Record<string, unknown> = {};
            const konzNamen: string[] = [];

            for (const kz of konzList) {
                konzNamen.push(kz.konzentration as string);
                konz_details[kz.konzentration as string] = {
                    id: kz.id,
                    beschreibung: kz.beschreibung,
                    kopfnoten: kz.kopfnoten,
                    herznoten: kz.herznoten,
                    basisnoten: kz.basisnoten,
                    bild_url: kz.bild_url
                };
                const vars = variantenMap.get(kz.id as number) || [];
                for (const v of vars) {
                    varianten.push({
                        id: v.id,
                        konzentration_id: kz.id,
                        konzentration: kz.konzentration,
                        ml: v.ml,
                        preis: v.preis,
                        bestand: v.bestand,
                        bild_url: kz.bild_url
                    });
                }
            }

            const preis = varianten.length ? Math.min(...varianten.map(v => v.preis as number)) : 0;

            return {
                ...a,
                beschreibung: firstKonz.beschreibung || '',
                kopfnoten: firstKonz.kopfnoten || '',
                herznoten: firstKonz.herznoten || '',
                basisnoten: firstKonz.basisnoten || '',
                bild_url: firstKonz.bild_url || null,
                konzentrationen: konzNamen,
                konz_details,
                preis,
                varianten
            };
        });
        return { ...k, artikel };
    });

    cache = result;
    cacheTime = now;
    res.json(result);
});

export function invalidateCache(): void {
    cache = null;
    cacheTime = 0;
}

export default router;
