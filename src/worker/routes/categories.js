import { Hono } from 'hono';
import { cleanupReservierungen } from '../lib/db.js';

const categories = new Hono();

// Kein In-Memory-Cache mehr (funktioniert nicht über verteilte Worker-Isolates hinweg) —
// D1-Reads sind schnell genug, siehe Migrationsplan.
categories.get('/', async (c) => {
    const DB = c.env.DB;
    await cleanupReservierungen(DB);

    const [{ results: kats }, { results: alleArtikel }, { results: alleKonz }, { results: alleVarianten }] = await Promise.all([
        DB.prepare('SELECT * FROM kategorien').all(),
        DB.prepare('SELECT * FROM artikel ORDER BY kategorie_id, sort_order, id').all(),
        DB.prepare(`
            SELECT ak.*, a.kategorie_id
            FROM artikel_konzentrationen ak
            JOIN artikel a ON a.id = ak.artikel_id
            ORDER BY ak.artikel_id, CASE ak.konzentration
                WHEN 'Eau de Cologne' THEN 1 WHEN 'Eau de Toilette' THEN 2 WHEN 'Eau de Parfum' THEN 3
                WHEN 'Parfum' THEN 4 WHEN 'Elixir' THEN 5 WHEN 'Extrait de Parfum' THEN 6 ELSE 99 END
        `).all(),
        DB.prepare(`
            SELECT v.*, ak.artikel_id, ak.konzentration
            FROM artikel_varianten v
            JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
            ORDER BY v.konzentration_id, v.id
        `).all()
    ]);

    const variantenMap = new Map();
    for (const v of alleVarianten) {
        if (!variantenMap.has(v.konzentration_id)) variantenMap.set(v.konzentration_id, []);
        variantenMap.get(v.konzentration_id).push(v);
    }

    const konzMap = new Map();
    for (const kz of alleKonz) {
        if (!konzMap.has(kz.artikel_id)) konzMap.set(kz.artikel_id, []);
        konzMap.get(kz.artikel_id).push(kz);
    }

    const artikelMap = new Map();
    for (const a of alleArtikel) {
        if (!artikelMap.has(a.kategorie_id)) artikelMap.set(a.kategorie_id, []);
        artikelMap.get(a.kategorie_id).push(a);
    }

    const result = kats.map(k => {
        const artikelRows = artikelMap.get(k.id) || [];
        const artikel = artikelRows.map(a => {
            const konzList = konzMap.get(a.id) || [];
            const firstKonz = konzList[0] || {};

            const varianten = [];
            const konz_details = {};
            const konzNamen = [];

            for (const kz of konzList) {
                konzNamen.push(kz.konzentration);
                konz_details[kz.konzentration] = {
                    id: kz.id,
                    beschreibung: kz.beschreibung,
                    kopfnoten: kz.kopfnoten,
                    herznoten: kz.herznoten,
                    basisnoten: kz.basisnoten,
                    bild_url: kz.bild_url
                };
                const vars = variantenMap.get(kz.id) || [];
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

            const preis = varianten.length ? Math.min(...varianten.map(v => v.preis)) : 0;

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

    // Live-Stock-Daten hinzufügen (Reservierungen berücksichtigen)
    const { results: reservierungen } = await DB.prepare(
        'SELECT variante_id, SUM(menge) as reserviert FROM reservierungen GROUP BY variante_id'
    ).all();
    const reservMap = new Map(reservierungen.map(r => [r.variante_id, r.reserviert]));

    const resultWithStock = result.map(k => ({
        ...k,
        artikel: k.artikel.map(a => ({
            ...a,
            varianten: a.varianten.map(v => {
                const reserviert = reservMap.get(v.id) || 0;
                return { ...v, verfuegbar: Math.max(0, v.bestand - reserviert) };
            })
        }))
    }));

    return c.json(resultWithStock);
});

export default categories;
