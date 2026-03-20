const { Router } = require('express');
const { db } = require('../database');

const router = Router();

router.get('/', (req, res) => {
    const kats = db.prepare('SELECT * FROM kategorien').all();
    const result = kats.map(k => {
        const artikelRows = db.prepare('SELECT * FROM artikel WHERE kategorie_id = ?').all(k.id);
        const artikel = artikelRows.map(a => {
            const konzList = db.prepare('SELECT * FROM artikel_konzentrationen WHERE artikel_id = ? ORDER BY id').all(a.id);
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
                const vars = db.prepare('SELECT * FROM artikel_varianten WHERE konzentration_id = ?').all(kz.id);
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
    res.json(result);
});

module.exports = router;