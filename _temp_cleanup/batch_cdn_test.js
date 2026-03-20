// Batch CDN URL tester for all missing product images
// Tests multiple EAN-based CDN URL patterns for each product

const https = require('https');
const http = require('http');

function testUrl(url) {
  return new Promise((resolve) => {
    const mod = url.startsWith('https') ? https : http;
    const req = mod.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
      resolve({ url, status: res.statusCode, ok: res.statusCode >= 200 && res.statusCode < 400 });
    });
    req.on('error', () => resolve({ url, status: 0, ok: false }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 0, ok: false }); });
    req.end();
  });
}

function cdnUrls(ean) {
  const c1 = ean[0], c2 = ean[1];
  return [
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}.jpg?w=600&q=80`,
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}_c.jpg?w=600&q=80`,
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}-1_live.jpeg?w=600&q=80`,
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}-1_c_live.jpeg?w=600&q=80`,
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}-1_live.jpg?w=600&q=80`,
    `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}-1_c_live.jpg?w=600&q=80`,
  ];
}

// Products still missing images with known/guessable EANs
const products = [
  // === PRODUCTS WITH NO IMAGE AT ALL ===
  { name: 'Cloud EDP (Ariana Grande)', eans: ['812256024644','812256023388','812256021056','812256024651'] },
  { name: 'Neroli Portofino EDP (Tom Ford)', eans: ['888066024068','888066023962','888066107463'] },
  { name: "L'Eau d'Issey EDT (Issey Miyake)", eans: ['3423478400252','3423478200456','3423474891658'] },
  { name: 'Bergamote 22 EDP (Le Labo)', eans: ['842185115960','842185131588'] },
  { name: 'Ombré Nomade Parfum (Louis Vuitton)', eans: ['3701002700116','3701002700109'] },
  { name: 'Alexandria II Parfum (Xerjoff)', eans: ['8054320900115','8054320901136'] },
  { name: 'Ambre Nuit EDP (Dior)', eans: ['3348900390706','3348901397018','3348901191548'] },
  { name: 'Interlude Man EDP (Amouage)', eans: ['701666410058','701666410041'] },
  { name: 'Black Afgano Parfum (Nasomatto)', eans: ['8717774840016','8717774840009'] },
  { name: 'Dylan Blue EDT (Versace)', eans: ['8011003825721','8011003826438','8011003826414'] },
  { name: 'Gentleman EDP (Givenchy)', eans: ['3274872334403','3274872399037','3274872425002','3274872366480','3274872424999'] },
  { name: 'Burberry Hero EDT', eans: ['3614228838016','3614228838023','3614228838030'] },
  { name: 'Flowerbomb EDP (V&R)', eans: ['3360374000004','3360374000011','3360374001131'] },
  { name: 'Paradoxe Le Parfum (Prada)', eans: ['3614274110371','3614274110340','8435137787807','3614274110357'] },
  { name: 'Nautica Voyage EDT', eans: ['3414200800716','3414200102674','3414202000572'] },
  { name: "L'Homme L'Eau EDT (YSL)", eans: ['3614271287564','3614271287557','3614271866691'] },
  { name: 'Spicebomb EDT (V&R)', eans: ['3351500012008','3351500012015','3351500981151'] },
  { name: 'Naxos EDP (Xerjoff)', eans: ['8054320900559','8054320900542'] },
  { name: 'By the Fireplace EDT (MM)', eans: ['3614271677587','3614271399687','3614271994523'] },
  { name: 'Wanted by Night EDP (Azzaro)', eans: ['3351500016907','3351500016914','3351500009367'] },
  { name: '1 Million EDT (Rabanne)', eans: ['3349668612598','3349668566235','3349668530434'] },
  { name: 'Lost Cherry EDP (Tom Ford)', eans: ['888066098892','888066098908','888066098915'] },
  { name: 'Bitter Peach EDP (Tom Ford)', eans: ['888066109635','888066109642','888066109659'] },
  { name: 'Jazz Club EDT (MM)', eans: ['3614270980589','3614270980596','3614271399601'] },
  { name: 'Bonbon EDP (V&R)', eans: ['8411061773123','8411061773130','3351500981236'] },
  { name: 'Santal 33 EDP (Le Labo)', eans: ['842185115960','842185130246'] },
  { name: 'Another 13 EDP (Le Labo)', eans: ['842185130246','842185115861'] },
  { name: 'Rehab EDP (Initio)', eans: ['3701415900974','3701415900967'] },
  { name: 'Molecule 01 EDT (Escentric)', eans: ['5060103310418','5060103310326','5060103310425'] },
  { name: 'Pegasus EDP (PdM)', eans: ['3700578502063','3700578502070','3700578520005'] },
  { name: 'Olympéa EDP (Rabanne)', eans: ['3349668572083','3349668530526','3349668576364'] },
  
  // === CONCENTRATION-SPECIFIC IMAGES (products that have shared image, need per-concentration) ===
  { name: 'Sauvage EDP', eans: ['3348901608053','3348901368261'] },
  { name: 'Sauvage Parfum', eans: ['3348901608060','3348901440585'] },
  { name: 'Sauvage Elixir', eans: ['3348901567572','3348901567565'] },
  { name: 'Bleu de Chanel EDP', eans: ['3145891073607','3145891073508'] },
  { name: 'Bleu de Chanel Parfum', eans: ['3145891071801','3145891071900'] },
  { name: 'BR540 Extrait', eans: ['3700559608678','3700559608661'] },
  { name: 'Coco Mademoiselle EDT', eans: ['3145891164602','3145891164701'] },
  { name: 'Black Opium Parfum', eans: ['3614273921725','3614273921718','3614273256513'] },
  { name: 'Angel EDT (Mugler)', eans: ['3439600056624','3439600056617','3439600056600'] },
  { name: 'Stronger With You EDP', eans: ['3614272889088','3614272889071'] },
  { name: 'Stronger With You Parfum', eans: ['3614273335805','3614273335799'] },
  { name: 'Born in Roma EDP (Valentino)', eans: ['3614273261357','3614273261340'] },
  { name: 'Light Blue EDP (D&G)', eans: ['8057971188246','8057971188185'] },
  { name: 'Eros EDP (Versace)', eans: ['8011003861088','8011003861064','8011003845354'] },
  { name: 'Eros Parfum (Versace)', eans: ['8011003884148','8011003884131'] },
  { name: "Terre d'Hermès EDP", eans: ['3346130013457','3346130009610','3346130413004'] },
  { name: "Terre d'Hermès Parfum", eans: ['3346130013501','3346130013518'] },
  { name: 'Boss Bottled EDP', eans: ['3614229828559','3614229828542'] },
  { name: 'Boss Bottled Parfum', eans: ['3616302779864','3616302779871'] },
  { name: 'Invictus EDP (Rabanne)', eans: ['3349668614585','3349668614578'] },
  { name: 'The One EDP (D&G)', eans: ['8057971180486','8057971180479'] },
  { name: 'Chance Eau Tendre EDP', eans: ['3145891263107','3145891263008'] },
  { name: 'Good Girl Parfum (CH)', eans: ['8411061028711','8411061028704'] },
  { name: 'La Vie Est Belle Parfum', eans: ['3614273010139','3614273010122','3614273604727'] },
  { name: 'Acqua di Giò EDP', eans: ['3614273953771','3614273953764'] },
  { name: 'Dylan Blue EDP (Versace)', eans: ['8011003839308','8011003839315'] },
  { name: '1 Million EDP (Rabanne)', eans: ['3349668586646','3349668586639','3349668571796'] },
  { name: '1 Million Parfum (Rabanne)', eans: ['3349668579839','3349668579822','3349668582365'] },
  { name: 'Spicebomb EDP (V&R)', eans: ['3614273475709','3614273475693'] },
  { name: 'Flowerbomb EDT (V&R)', eans: ['3360374001131','3360374001148','3360374001155'] },
  { name: 'Burberry Hero EDP', eans: ['3614228838085','3614228838092'] },
];

async function main() {
  const results = {};
  let found = 0;
  
  for (const product of products) {
    const allUrls = product.eans.flatMap(ean => cdnUrls(ean));
    const tests = await Promise.all(allUrls.map(testUrl));
    const working = tests.filter(t => t.ok);
    
    if (working.length > 0) {
      results[product.name] = working[0].url;
      found++;
      console.log(`✅ ${product.name}: ${working[0].url}`);
    } else {
      console.log(`❌ ${product.name}: no working URL found`);
    }
  }
  
  console.log(`\n=== SUMMARY ===`);
  console.log(`Found: ${found}/${products.length}`);
  console.log(`\nWorking URLs:`);
  for (const [name, url] of Object.entries(results)) {
    console.log(`  "${name}": "${url}"`);
  }
  
  require('fs').writeFileSync('batch-cdn-results.json', JSON.stringify(results, null, 2));
}

main();
