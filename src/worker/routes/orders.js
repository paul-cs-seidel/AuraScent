import { Hono } from 'hono';
import { cleanupReservierungen } from '../lib/db.js';

const orders = new Hono();

// POST /api/bestellen
//
// D1 hat keine interaktiven Transaktionen wie better-sqlite3 (nur db.batch(), das mehrere
// Statements atomar ausführt, aber bei "0 Zeilen betroffen" keinen Fehler wirft). Deshalb
// zweiphasig: zuerst Bestand-Decrements als Batch mit optimistischem Lock (WHERE bestand >= ?),
// Ergebnis prüfen — bei Fehlschlag werden die bereits erfolgreichen Decrements per Batch
// zurückgebucht (Kompensation), erst danach wird die Bestellung angelegt.
orders.post('/', async (c) => {
    const DB = c.env.DB;
    const session = c.get('session');
    await cleanupReservierungen(DB);

    const wk = session.get('warenkorb') || [];
    if (!wk.length) return c.json({ erfolg: false, meldung: 'Warenkorb ist leer!' }, 400);

    const sessionId = session.id;

    const ids = wk.map(item => item.variante_id);
    const placeholders = ids.map(() => '?').join(',');
    const { results: varianten } = await DB.prepare(`
        SELECT v.id, v.konzentration_id, v.ml, v.preis, v.bestand,
               ak.konzentration, a.name as artikel_name
        FROM artikel_varianten v
        JOIN artikel_konzentrationen ak ON ak.id = v.konzentration_id
        JOIN artikel a ON a.id = ak.artikel_id
        WHERE v.id IN (${placeholders})
    `).bind(...ids).all();
    const variantenMap = new Map(varianten.map(v => [v.id, v]));

    let gesamt = 0;
    const positionen = wk.map(item => {
        const v = variantenMap.get(item.variante_id);
        if (!v) return null;
        gesamt += v.preis * item.menge;
        return { v, menge: item.menge };
    }).filter(Boolean);

    if (!positionen.length)
        return c.json({ erfolg: false, meldung: 'Keine gültigen Artikel im Warenkorb.' }, 400);

    // Phase 1: Bestand atomar prüfen + reduzieren
    const stockUpdates = positionen.map(p =>
        DB.prepare('UPDATE artikel_varianten SET bestand = bestand - ? WHERE id = ? AND bestand >= ?')
            .bind(p.menge, p.v.id, p.menge)
    );
    const stockResults = await DB.batch(stockUpdates);

    const fehlgeschlagen = positionen.filter((_, i) => !stockResults[i].meta.changes);

    if (fehlgeschlagen.length) {
        const rollback = positionen
            .filter((_, i) => stockResults[i].meta.changes)
            .map(p => DB.prepare('UPDATE artikel_varianten SET bestand = bestand + ? WHERE id = ?').bind(p.menge, p.v.id));
        if (rollback.length) await DB.batch(rollback);

        return c.json({
            erfolg: false,
            meldung: `"${fehlgeschlagen[0].v.artikel_name}" ist nicht mehr in ausreichender Menge verfügbar.`
        }, 409);
    }

    // Phase 2: Bestellung anlegen (Bestand ist bereits sicher reserviert)
    const userId = session.get('userId') || null;
    const erstelltAm = new Date().toISOString().split('T')[0];
    const { meta } = await DB.prepare(
        'INSERT INTO bestellungen (user_id,datum,gesamt) VALUES (?,?,?)'
    ).bind(userId, erstelltAm, gesamt).run();
    const bid = meta.last_row_id;

    const artikelInserts = positionen.map(p =>
        DB.prepare(
            'INSERT INTO bestellung_artikel (bestellung_id,variante_id,artikel_name,konzentration,ml,preis,menge) VALUES (?,?,?,?,?,?,?)'
        ).bind(bid, p.v.id, p.v.artikel_name, p.v.konzentration, p.v.ml, p.v.preis, p.menge)
    );
    const deleteReservierungen = DB.prepare('DELETE FROM reservierungen WHERE session_id = ?').bind(sessionId);
    await DB.batch([...artikelInserts, deleteReservierungen]);

    session.set('warenkorb', []);
    return c.json({ erfolg: true, bestellungId: bid });
});

export default orders;
