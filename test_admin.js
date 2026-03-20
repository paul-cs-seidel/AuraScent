const http = require('http');

function req(method, path, body) {
    return new Promise((resolve, reject) => {
        const opts = { hostname: 'localhost', port: 3000, path, method, headers: {} };
        if (body) opts.headers['Content-Type'] = 'application/json';
        // We need a cookie jar for session
        if (req._cookie) opts.headers['Cookie'] = req._cookie;
        const r = http.request(opts, res => {
            if (res.headers['set-cookie']) req._cookie = res.headers['set-cookie'][0].split(';')[0];
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } catch { resolve(data); }
            });
        });
        r.on('error', reject);
        if (body) r.write(JSON.stringify(body));
        r.end();
    });
}

async function test() {
    // Login as admin
    const login = await req('POST', '/api/auth/login', { email: 'admin@shop.de', passwort: 'admin123' });
    console.log('Login:', login.erfolg ? 'OK' : 'FAIL');

    // Get article list
    const list = await req('GET', '/api/admin/artikel');
    console.log('Artikel count:', list.length);

    // Get single article
    const detail = await req('GET', '/api/admin/artikel/1');
    console.log('Detail:', detail.name, '- Konz:', detail.konzentrationen?.length);
    detail.konzentrationen?.forEach(k => {
        console.log('  ', k.konzentration, '- Varianten:', k.varianten?.length, '- Bild:', k.bild_url ? 'yes' : 'no');
    });

    // Update article
    const upd = await req('PUT', '/api/admin/artikel/1', { name: 'Sauvage', marke: 'Dior', duftfamilie: 'Aromatisch Fougère' });
    console.log('Update Grunddaten:', upd.erfolg ? 'OK' : 'FAIL');

    // Update concentration
    const kid = detail.konzentrationen[0].id;
    const updK = await req('PUT', `/api/admin/konzentrationen/${kid}`, {
        beschreibung: 'Test Beschreibung', kopfnoten: 'Bergamotte', herznoten: 'Lavendel', basisnoten: 'Zedernholz',
        bild_url: 'https://example.com/test.jpg'
    });
    console.log('Update Konzentration:', updK.erfolg ? 'OK' : 'FAIL');

    // Add concentration
    const newK = await req('POST', '/api/admin/konzentrationen', {
        artikel_id: 1, konzentration: 'Eau de Cologne'
    });
    console.log('Neue Konzentration:', newK.erfolg ? 'OK (id:' + newK.id + ')' : newK.fehler || 'FAIL');

    // Add variant
    if (newK.id) {
        const newV = await req('POST', '/api/admin/varianten', {
            konzentration_id: newK.id, ml: '50ml', preis: 55
        });
        console.log('Neue Variante:', newV.erfolg ? 'OK' : newV.fehler || 'FAIL');
    }

    // Verify
    const detail2 = await req('GET', '/api/admin/artikel/1');
    console.log('After changes:', detail2.name, '- Konz:', detail2.konzentrationen?.length);
    detail2.konzentrationen?.forEach(k => {
        console.log('  ', k.konzentration, '- Varianten:', k.varianten?.length, '- Bild:', k.bild_url ? 'yes' : 'no', '- Desc:', (k.beschreibung || '').substring(0, 30));
    });

    // Cleanup: delete the Eau de Cologne we added
    if (newK.id) {
        await req('DELETE', `/api/admin/konzentrationen/${newK.id}`);
        console.log('Cleanup: Eau de Cologne entfernt');
    }

    // Restore original beschreibung
    await req('PUT', `/api/admin/konzentrationen/${kid}`, {
        beschreibung: 'Frisch, würzig und magnetisch – der Duft der Wildnis.',
        kopfnoten: 'Bergamotte, Pfeffer', herznoten: 'Sichuan-Pfeffer, Lavendel, Geranie',
        basisnoten: 'Ambroxan, Zedernholz, Labdanum',
        bild_url: 'https://cdn.flaconi.net/media/catalog/product/3/3/3348901520195-1_c_live.jpeg?w=600&q=80'
    });
    console.log('Restore: Original data restored');
}

test().catch(e => console.error(e));
