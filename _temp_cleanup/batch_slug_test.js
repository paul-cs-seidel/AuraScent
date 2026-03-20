// Test slug-format CDN URLs on cdn.flaconi.de
const https = require('https');

function testUrl(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
      resolve({ url, status: res.statusCode, ok: res.statusCode >= 200 && res.statusCode < 400 });
    });
    req.on('error', () => resolve({ url, status: 0, ok: false }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 0, ok: false }); });
    req.end();
  });
}

// Slug-format URLs follow: cdn.flaconi.de/media/catalog/product/{c1}/{c2}/{slug}.jpg?w=600&q=80
// where c1 and c2 are first two chars of slug
function slugUrl(slug) {
  return `https://cdn.flaconi.de/media/catalog/product/${slug[0]}/${slug[1]}/${slug}.jpg?w=600&q=80`;
}

// Products with potential slug-format URLs
const slugTests = [
  // Dylan Blue (already confirmed)
  { name: 'Dylan Blue EDT', slugs: ['versace-dylan-blue-eau-de-toilette-30-ml-8011003825721','versace-dylan-blue-eau-de-toilette-50-ml-8011003826421','versace-dylan-blue-eau-de-toilette-100-ml-8011003826438'] },
  { name: 'Dylan Blue EDP', slugs: ['versace-dylan-blue-eau-de-parfum-50-ml-8011003839308','versace-dylan-blue-pour-homme-eau-de-parfum-50-ml-8011003839308'] },
  // Cloud
  { name: 'Cloud EDP', slugs: ['ariana-grande-cloud-eau-de-parfum-30-ml-812256024644','ariana-grande-cloud-eau-de-parfum-50-ml-812256023388','ariana-grande-cloud-eau-de-parfum-100-ml-812256021056'] },
  // Neroli Portofino
  { name: 'Neroli Portofino EDP', slugs: ['tom-ford-neroli-portofino-eau-de-parfum-50-ml-888066024068','tom-ford-neroli-portofino-eau-de-parfum-30-ml-888066023962','tom-ford-neroli-portofino-eau-de-parfum-100-ml-888066107463'] },
  // Gentleman Givenchy
  { name: 'Gentleman EDP Givenchy', slugs: ['givenchy-gentleman-eau-de-parfum-50-ml-3274872399037','givenchy-gentleman-eau-de-parfum-100-ml-3274872399044','givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872399037','givenchy-gentleman-eau-de-toilette-50-ml-3274872424999'] },
  // Spicebomb
  { name: 'Spicebomb EDT', slugs: ['viktor-and-rolf-spicebomb-eau-de-toilette-50-ml-3351500012008','viktor-and-rolf-spicebomb-eau-de-toilette-90-ml-3351500012015','viktor-rolf-spicebomb-eau-de-toilette-50-ml-3351500012008'] },
  { name: 'Spicebomb EDP', slugs: ['viktor-and-rolf-spicebomb-extreme-eau-de-parfum-50-ml-3614273475709','viktor-and-rolf-spicebomb-eau-de-parfum-50-ml-3614273475709'] },
  // Ambre Nuit
  { name: 'Ambre Nuit EDP', slugs: ['dior-ambre-nuit-eau-de-parfum-40-ml-3348900390706','dior-privee-ambre-nuit-eau-de-parfum-125-ml-3348901397018','christian-dior-ambre-nuit-eau-de-parfum-125-ml-3348901397018'] },
  // Flowerbomb EDT
  { name: 'Flowerbomb EDT', slugs: ['viktor-and-rolf-flowerbomb-eau-de-toilette-30-ml-3360374001131','viktor-and-rolf-flowerbomb-eau-de-toilette-50-ml-3360374001148','viktor-and-rolf-flowerbomb-eau-de-toilette-100-ml-3360374001155'] },
  // Lost Cherry
  { name: 'Lost Cherry EDP', slugs: ['tom-ford-lost-cherry-eau-de-parfum-30-ml-888066098892','tom-ford-lost-cherry-eau-de-parfum-50-ml-888066098908','tom-ford-lost-cherry-eau-de-parfum-100-ml-888066098915'] },
  // Bitter Peach
  { name: 'Bitter Peach EDP', slugs: ['tom-ford-bitter-peach-eau-de-parfum-30-ml-888066109635','tom-ford-bitter-peach-eau-de-parfum-50-ml-888066109642'] },
  // By the Fireplace
  { name: 'By the Fireplace EDT', slugs: ['maison-margiela-by-the-fireplace-eau-de-toilette-30-ml-3614271677587','maison-margiela-by-the-fireplace-eau-de-toilette-100-ml-3614271399687','maison-martin-margiela-by-the-fireplace-eau-de-toilette-30-ml-3614271677587'] },
  // Jazz Club
  { name: 'Jazz Club EDT', slugs: ['maison-margiela-jazz-club-eau-de-toilette-30-ml-3614270980589','maison-margiela-jazz-club-eau-de-toilette-100-ml-3614270980596','maison-martin-margiela-jazz-club-eau-de-toilette-30-ml-3614270980589'] },
  // Bonbon
  { name: 'Bonbon EDP', slugs: ['viktor-and-rolf-bonbon-eau-de-parfum-30-ml-8411061773123','viktor-and-rolf-bonbon-eau-de-parfum-50-ml-8411061773130'] },
  // Wanted by Night
  { name: 'Wanted by Night EDP', slugs: ['azzaro-wanted-by-night-eau-de-parfum-50-ml-3351500016907','azzaro-wanted-by-night-eau-de-parfum-100-ml-3351500016914'] },
  // Paradoxe Le Parfum
  { name: 'Paradoxe Le Parfum', slugs: ['prada-paradoxe-le-parfum-parfum-30-ml-3614274110371','prada-paradoxe-le-parfum-parfum-50-ml-3614274110340'] },
  // L'Homme L'Eau
  { name: "L'Homme L'Eau EDT", slugs: ['yves-saint-laurent-l-homme-l-eau-eau-de-toilette-60-ml-3614271287564','ysl-l-homme-l-eau-eau-de-toilette-60-ml-3614271287564'] },
  // Black Afgano
  { name: 'Black Afgano', slugs: ['nasomatto-black-afgano-parfum-30-ml-8717774840016','nasomatto-black-afgano-extrait-de-parfum-30-ml-8717774840016'] },
  // Molecule 01
  { name: 'Molecule 01 EDT', slugs: ['escentric-molecules-molecule-01-eau-de-toilette-30-ml-5060103310418','escentric-molecules-molecule-01-eau-de-toilette-100-ml-5060103310326'] },
  // Pegasus
  { name: 'Pegasus EDP', slugs: ['parfums-de-marly-pegasus-eau-de-parfum-75-ml-3700578502063','parfums-de-marly-pegasus-eau-de-parfum-125-ml-3700578502070'] },
  // Rehab
  { name: 'Rehab EDP', slugs: ['initio-rehab-eau-de-parfum-90-ml-3701415900974','initio-parfums-prives-rehab-eau-de-parfum-90-ml-3701415900974'] },
  // Santal 33
  { name: 'Santal 33 EDP', slugs: ['le-labo-santal-33-eau-de-parfum-50-ml-842185115960','le-labo-santal-33-eau-de-parfum-100-ml-842185130246'] },
  // Another 13
  { name: 'Another 13 EDP', slugs: ['le-labo-another-13-eau-de-parfum-50-ml-842185115861','le-labo-another-13-eau-de-parfum-100-ml-842185130253'] },
  // Naxos
  { name: 'Naxos EDP', slugs: ['xerjoff-naxos-eau-de-parfum-50-ml-8054320900559','xerjoff-naxos-eau-de-parfum-100-ml-8054320900542'] },
  // Alexandria II
  { name: 'Alexandria II', slugs: ['xerjoff-alexandria-ii-parfum-50-ml-8054320900115','xerjoff-alexandria-ii-eau-de-parfum-50-ml-8054320900115'] },
  // Bergamote 22
  { name: 'Bergamote 22 EDP', slugs: ['le-labo-bergamote-22-eau-de-parfum-50-ml-842185115847','le-labo-bergamote-22-eau-de-parfum-100-ml-842185131588'] },
  // Stronger With You EDP
  { name: 'Stronger With You EDP', slugs: ['giorgio-armani-emporio-armani-stronger-with-you-intensely-eau-de-parfum-50-ml-3614272889088'] },
  // Angel EDT
  { name: 'Angel EDT Mugler', slugs: ['mugler-angel-eau-de-toilette-30-ml-3439600056624','mugler-angel-eau-de-toilette-50-ml-3439600056617','thierry-mugler-angel-eau-de-toilette-30-ml-3439600056624'] },
  // Ombré Nomade (LV probably not on Flaconi, but try)
  { name: 'Ombré Nomade', slugs: ['louis-vuitton-ombre-nomade-parfum-100-ml-3701002700116'] },
  // Burberry Hero EDP
  { name: 'Burberry Hero EDP', slugs: ['burberry-hero-eau-de-parfum-50-ml-3614228838085','burberry-hero-eau-de-parfum-100-ml-3614228838092'] },
  // 1 Million EDP
  { name: '1 Million EDP', slugs: ['rabanne-1-million-eau-de-parfum-50-ml-3349668586646','paco-rabanne-1-million-eau-de-parfum-50-ml-3349668586646'] },
  // Eros Parfum
  { name: 'Eros Parfum', slugs: ['versace-eros-parfum-100-ml-8011003884148','versace-eros-parfum-200-ml-8011003884131'] },
  // Boss Bottled Parfum
  { name: 'Boss Bottled Parfum', slugs: ['hugo-boss-boss-bottled-parfum-50-ml-3616302779864','hugo-boss-boss-bottled-parfum-100-ml-3616302779871'] },
  // Good Girl Parfum
  { name: 'Good Girl Parfum', slugs: ['carolina-herrera-good-girl-parfum-50-ml-8411061028711','carolina-herrera-good-girl-parfum-80-ml-8411061028704'] },
  // La Vie Est Belle Parfum
  { name: 'La Vie Est Belle Parfum', slugs: ['lancome-la-vie-est-belle-parfum-50-ml-3614273010139','lancome-la-vie-est-belle-l-extrait-parfum-50-ml-3614273604727'] },
  // Terre d'Hermès EDP
  { name: "Terre d'Hermès EDP", slugs: ['hermes-terre-d-hermes-eau-intense-vetiver-eau-de-parfum-50-ml-3346130413004','hermes-terre-d-hermes-eau-de-parfum-50-ml-3346130013457'] },
  // BR540 Extrait
  { name: 'BR540 Extrait', slugs: ['maison-francis-kurkdjian-baccarat-rouge-540-extrait-de-parfum-35-ml-3700559608678','maison-francis-kurkdjian-baccarat-rouge-540-extrait-de-parfum-70-ml-3700559608661'] },
];

async function main() {
  const results = {};
  let found = 0;
  
  for (const product of slugTests) {
    const urls = product.slugs.map(s => slugUrl(s));
    const tests = await Promise.all(urls.map(testUrl));
    const working = tests.filter(t => t.ok);
    
    if (working.length > 0) {
      results[product.name] = working[0].url;
      found++;
      console.log(`✅ ${product.name}: ${working[0].url}`);
    } else {
      console.log(`❌ ${product.name}: no working URL`);
    }
  }
  
  console.log(`\n=== Found: ${found}/${slugTests.length} ===`);
  console.log(JSON.stringify(results, null, 2));
  require('fs').writeFileSync('slug-cdn-results.json', JSON.stringify(results, null, 2));
}

main();
