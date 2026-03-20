/**
 * Test CDN URLs for perfume products using known EAN codes.
 * The CDN doesn't block requests unlike the product pages.
 * 
 * CDN URL pattern: cdn.flaconi.net/media/catalog/product/{ean[0]}/{ean[1]}/{ean}-1_live.jpeg?w=600&q=80
 * or: cdn.flaconi.net/media/catalog/product/{ean[0]}/{ean[1]}/{ean}-1_c_live.jpeg?w=600&q=80
 * or: cdn.flaconi.net/media/catalog/product/{ean[0]}/{ean[1]}/{ean}_c.jpeg?w=600&q=80
 */

// Products that NEED images (currently missing in seed.js)
// Plus concentration-specific EANs for multi-concentration products
const EANS_TO_TEST = [
  // === MISSING IMAGES ===
  // Angel (Mugler) - various EANs for different sizes
  { name: 'Angel EDT', eans: ['3439600056518','3439600056501','3439602309643'] },
  { name: 'Angel EDP', eans: ['3439600056525','3439602302903','3439600056556','3439600056532'] },
  
  // Cloud (Ariana Grande)
  { name: 'Cloud EDP', eans: ['812256023913','812256023920','812256023937'] },
  
  // Neroli Portofino (Tom Ford)
  { name: 'Neroli Portofino EDP', eans: ['888066024037','888066024044','888066107500'] },
  
  // L'Eau d'Issey (Issey Miyake)
  { name: "L'Eau d'Issey EDT", eans: ['3423470481099','3423470481082','3423478400252'] },
  { name: "L'Eau d'Issey EDP", eans: ['3423474891955','3423222064068','3423222064075'] },
  
  // Bergamote 22 (Le Labo)
  { name: 'Bergamote 22 EDP', eans: ['810034810403','810034810397'] },
  
  // Alexandria II (Xerjoff)
  { name: 'Alexandria II', eans: ['8033488158200','8033488153106'] },
  
  // Ambre Nuit (Dior)
  { name: 'Ambre Nuit EDP', eans: ['3348900672208','3348901419048','3348901419055'] },
  
  // Interlude Man (Amouage)
  { name: 'Interlude Man EDP', eans: ['701666410065','701666410058'] },
  
  // Black Afgano (Nasomatto)
  { name: 'Black Afgano', eans: ['8717774840078'] },
  
  // Dylan Blue (Versace)
  { name: 'Dylan Blue EDT', eans: ['8011003825721','8011003825738','8011003825745','8011003825769'] },
  { name: 'Dylan Blue EDP', eans: ['8011003861118','8011003861125','8011003861101'] },
  
  // Gentleman (Givenchy)
  { name: 'Gentleman EDT', eans: ['3274872399020','3274872399044','3274872399037'] },
  { name: 'Gentleman EDP', eans: ['3274872399068','3274872399051','3274872399082'] },
  
  // Burberry Hero
  { name: 'Burberry Hero EDT', eans: ['3614228838016','3614228838023','3614228838030','3386460124201'] },
  { name: 'Burberry Hero EDP', eans: ['3614228840866','3614228840873','3614228840880'] },
  
  // Flowerbomb (Viktor & Rolf)
  { name: 'Flowerbomb EDP', eans: ['3360374004781','3360374000776','3360374000738','8906010910174'] },
  { name: 'Flowerbomb EDT', eans: ['3360374004460','3360372002789'] },
  
  // Paradoxe Le Parfum (Prada)
  { name: 'Paradoxe Le Parfum', eans: ['8435137784332','8435137784349','8435137784356'] },
  
  // Nautica Voyage
  { name: 'Nautica Voyage EDT', eans: ['3607342166806','3614220010748','3614220010755'] },
  
  // L'Homme L'Eau (YSL)
  { name: "L'Homme L'Eau EDT", eans: ['3614273876438','3614273876445','3614273876452'] },
  
  // Spicebomb (Viktor & Rolf)
  { name: 'Spicebomb EDT', eans: ['3351500000449','3351500000432','3351500012176'] },
  { name: 'Spicebomb EDP', eans: ['3614273308182','3614273308212','3351500017119'] },
  
  // Naxos (Xerjoff)
  { name: 'Naxos EDP', eans: ['8033488155438','8033488153106'] },
  
  // By the Fireplace (Maison Margiela)
  { name: 'By the Fireplace EDT', eans: ['3614271206992','3614271206985','3614271399946'] },
  
  // Wanted by Night (Azzaro)
  { name: 'Wanted by Night EDP', eans: ['3351500013845','3351500013838','3351500013821'] },
  
  // 1 Million (Paco Rabanne)
  { name: '1 Million EDT', eans: ['3349668640621','3349668640614','3349668640638'] },
  { name: '1 Million EDP', eans: ['3349668614738','3349668614752','3349668614745'] },
  { name: '1 Million Parfum', eans: ['3349668588015','3349668588008','3349668588022'] },
  
  // Lost Cherry (Tom Ford)
  { name: 'Lost Cherry EDP', eans: ['888066098465','888066098472','888066098489'] },
  
  // Bitter Peach (Tom Ford)
  { name: 'Bitter Peach EDP', eans: ['888066100334','888066100341','888066100358'] },
  
  // Jazz Club (Maison Margiela)
  { name: 'Jazz Club EDT', eans: ['3614271390530','3614271390523','3614271399939'] },
  
  // Bonbon (Viktor & Rolf)
  { name: 'Bonbon EDP', eans: ['8411061750124','8411061750131','3605521861641'] },
  
  // Olympéa (Paco Rabanne)
  { name: 'Olympéa EDP', eans: ['3349668572083','3349668572090','3349668572076'] },
  
  // Santal 33 (Le Labo)
  { name: 'Santal 33 EDP', eans: ['810034810540','810034810557','810034810175'] },
  
  // Another 13 (Le Labo)
  { name: 'Another 13 EDP', eans: ['810034810557','810034810564','810034810274'] },
  
  // Rehab (Initio)
  { name: 'Rehab EDP', eans: ['3701415900189','3700578520098'] },
  
  // Molecule 01 (Escentric Molecules)
  { name: 'Molecule 01 EDT', eans: ['5060103310012','5060103310029','5060103310050'] },
  
  // Pegasus (Parfums de Marly)
  { name: 'Pegasus EDP', eans: ['3700578501158','3700578501141','3700578525000'] },
  
  // === CONCENTRATION-SPECIFIC (products WITH images but need per-concentration) ===
  // Bleu de Chanel
  { name: 'Bleu de Chanel EDT', eans: ['3145891073508','3145891073201','3145891073300'] },
  { name: 'Bleu de Chanel EDP', eans: ['3145891073607','3145891073706','3145891073805'] },
  { name: 'Bleu de Chanel Parfum', eans: ['3145891072501','3145891072600','3145891072709'] },
  
  // Baccarat Rouge 540 Extrait
  { name: 'BR540 Extrait', eans: ['3700559608715','3700559608708','3700559608722'] },
  
  // Coco Mademoiselle EDT vs EDP  
  { name: 'Coco Mademoiselle EDT', eans: ['3145891163308','3145891163407'] },
  
  // Acqua di Giò EDP
  { name: 'Acqua di Giò EDP', eans: ['3614273953771','3614273953788','3614272865228'] },
  
  // Black Opium Parfum
  { name: 'Black Opium Parfum', eans: ['3614274076516','3614274076509','3614274076493'] },
  
  // Stronger With You
  { name: 'Stronger With You EDT', eans: ['3614272225695','3614272225701','3614272225718'] },
  { name: 'Stronger With You EDP', eans: ['3614273335898','3614273335904','3614272889538'] },
  
  // Light Blue EDP
  { name: 'Light Blue EDP', eans: ['8057971188246','8057971188253','8057971188260'] },
  
  // Eros
  { name: 'Eros EDT', eans: ['8011003809196','8011003809202','8011003809219','8011003809226'] },
  { name: 'Eros EDP', eans: ['8011003861804','8011003861811','8011003862009','8011003862023'] },
  { name: 'Eros Parfum', eans: ['8011003873647','8011003873654','8011003873432'] },
  
  // Terre d'Hermès
  { name: "Terre d'Hermès EDP", eans: ['3346131403721','3346131403738','3346131403745'] },
  { name: "Terre d'Hermès Parfum", eans: ['3346130009627','3346130013211','3346130013228'] },
  
  // Boss Bottled  
  { name: 'Boss Bottled EDP', eans: ['3614228850599','3614228850605','3614228850612'] },
  { name: 'Boss Bottled Parfum', eans: ['3616302779826','3616302779833','3616302779840'] },
  
  // Good Girl
  { name: 'Good Girl Parfum', eans: ['8411061063996','8411061058893','8411061063972'] },
  
  // Born in Roma
  { name: 'Born in Roma EDT', eans: ['3614272761421','3614272761438','3614272761445'] },
  { name: 'Born in Roma EDP', eans: ['3614273261357','3614273261364','3614273261371'] },
  
  // Oud Satin Mood Extrait
  { name: 'Oud Satin Mood Extrait', eans: ['3700559611470','3700559611463'] },
  
  // Invictus EDP
  { name: 'Invictus EDP', eans: ['3349668614578','3349668614585','3349668614592'] },
  
  // The One EDP
  { name: 'The One EDP', eans: ['8057971180486','8057971180493','8057971180509'] },
  
  // La Vie Est Belle Parfum
  { name: 'La Vie Est Belle Parfum', eans: ['3614273923897','3614273923903','3614273923910'] },
  
  // 1 Million EDT/EDP/Parfum - also needed with correct variant coding
  { name: 'Mon Guerlain EDT', eans: ['3346470137448','3346470138643','3346470138650'] },
  
  // Flowerbomb EDT
  { name: 'Miss Dior EDT', eans: ['3348900066915','3348900067578','3348901580625'] },
  
  // J'adore EDT
  { name: "J'adore EDT", eans: ['3348900417489','3348900417496'] },
  
  // Sì Parfum
  { name: 'Sì Parfum', eans: ['3614273728003','3614273728010'] },
  
  // Chance Eau Tendre EDP
  { name: 'Chance Eau Tendre EDP', eans: ['3145891263107','3145891263206','3145891263305'] },
  
  // Uomo
  { name: 'Uomo EDT', eans: ['3614272732230','3614272732247'] },
  { name: 'Uomo EDP', eans: ['3614272931985','3614272931992'] },
];

// CDN URL patterns to test for each EAN
function buildUrls(ean) {
  const c1 = ean[0];
  const c2 = ean[1];
  const base = `https://cdn.flaconi.net/media/catalog/product/${c1}/${c2}/${ean}`;
  return [
    `${base}-1_live.jpeg?w=600&q=80`,
    `${base}-1_c_live.jpeg?w=600&q=80`,
    `${base}_c.jpeg?w=600&q=80`,
    `${base}_c.jpg?w=600&q=80`,
    `${base}-1_live.jpg?w=600&q=80`,
    `${base}-1_c_live.jpg?w=600&q=80`,
    `${base}.jpg?w=600&q=80`,
  ];
}

async function testUrl(url) {
  try {
    const resp = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
    return resp.ok;
  } catch {
    return false;
  }
}

async function main() {
  const results = {};
  let found = 0;
  let missing = 0;
  
  for (let i = 0; i < EANS_TO_TEST.length; i += 5) {
    const batch = EANS_TO_TEST.slice(i, i + 5);
    
    const batchPromises = batch.map(async (product) => {
      for (const ean of product.eans) {
        const urls = buildUrls(ean);
        for (const url of urls) {
          const ok = await testUrl(url);
          if (ok) {
            results[product.name] = url;
            console.log(`✅ ${product.name}: ${url}`);
            found++;
            return;
          }
        }
      }
      console.log(`❌ ${product.name}: no working URL found`);
      missing++;
    });
    
    await Promise.all(batchPromises);
  }
  
  console.log(`\n=== Summary: ${found} found, ${missing} missing ===\n`);
  console.log(JSON.stringify(results, null, 2));
  
  const fs = require('fs');
  fs.writeFileSync('cdn-image-results.json', JSON.stringify(results, null, 2));
  console.log('\nWritten to cdn-image-results.json');
}

main().catch(console.error);
