const http = require('http');
function req(method, path, body) {
    return new Promise((resolve, reject) => {
        const opts = { hostname: 'localhost', port: 3000, path, method, headers: {} };
        if (body) opts.headers['Content-Type'] = 'application/json';
        if (req._cookie) opts.headers['Cookie'] = req._cookie;
        const r = http.request(opts, res => {
            if (res.headers['set-cookie']) req._cookie = res.headers['set-cookie'][0].split(';')[0];
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => { try { resolve(JSON.parse(data)); } catch { resolve(data); } });
        });
        r.on('error', reject);
        if (body) r.write(JSON.stringify(body));
        r.end();
    });
}
async function test() {
    await req('POST', '/api/auth/login', { email: 'admin@shop.de', passwort: 'admin123' });

    // Create article with only base data (new flow)
    const res = await req('POST', '/api/admin/artikel', {
        kategorie_id: 1, name: 'Test Parfum', marke: 'TestMarke', duftfamilie: 'Orientalisch', geschlecht: 'Damen'
    });
    console.log('Create:', res);

    // Verify it's empty (no concentrations or variants yet)
    const detail = await req('GET', `/api/admin/artikel/${res.id}`);
    console.log('Detail:', detail.name, '| Konz:', detail.konzentrationen?.length, '| Geschlecht:', detail.geschlecht, '| Duftfamilie:', detail.duftfamilie);

    // Add a concentration
    const k = await req('POST', '/api/admin/konzentrationen', {
        artikel_id: res.id, konzentration: 'Eau de Parfum', beschreibung: 'Test Beschreibung'
    });
    console.log('Add Konz:', k);

    // Add variant
    const v = await req('POST', '/api/admin/varianten', { konzentration_id: k.id, ml: '50ml', preis: 89.99 });
    console.log('Add Variante:', v);

    // Verify full structure
    const final = await req('GET', `/api/admin/artikel/${res.id}`);
    console.log('Final:', final.name, '| Konz:', final.konzentrationen?.length);
    final.konzentrationen?.forEach(kz => {
        console.log('  ', kz.konzentration, '| Varianten:', kz.varianten?.length, '| Desc:', kz.beschreibung);
    });

    // Cleanup
    await req('DELETE', `/api/admin/artikel/${res.id}`);
    console.log('Cleanup: Test article deleted');
}
test().catch(console.error);
