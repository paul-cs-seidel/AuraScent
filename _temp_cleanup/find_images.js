const https = require('https');

function testUrl(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', timeout: 8000, headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'Referer': 'https://www.flaconi.de/' } }, (res) => {
      resolve({ url, status: res.statusCode });
    });
    req.on('error', () => resolve({ url, status: 'error' }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 'timeout' }); });
    req.end();
  });
}

const urls = {
  // --- MISSING IMAGES (no bild at all) ---
  'Angel EDT': 'https://cdn.flaconi.de/media/catalog/product/m/u/mugler-angel-eau-de-toilette-50-ml-3439600235104.jpg?w=600&q=80',
  'Angel EDP': 'https://cdn.flaconi.de/media/catalog/product/m/u/mugler-angel-eau-de-parfum-25-ml-3439600204100.jpg?w=600&q=80',
  'Cloud': 'https://cdn.flaconi.de/media/catalog/product/a/r/ariana-grande-cloud-eau-de-parfum-30-ml-812256025047.jpg?w=600&q=80',
  'Neroli Portofino': 'https://cdn.flaconi.net/media/catalog/product/8/8/888066024068-1_live.jpeg?w=600&q=80',
  'LEau dIssey EDT': 'https://cdn.flaconi.de/media/catalog/product/i/s/issey-miyake-l-eau-d-issey-eau-de-toilette-25-ml-3423470481129.jpg?w=600&q=80',
  'LEau dIssey EDP': 'https://cdn.flaconi.de/media/catalog/product/i/s/issey-miyake-l-eau-d-issey-eau-de-parfum-25-ml-3423478400252.jpg?w=600&q=80',
  'Bergamote 22': 'https://cdn.flaconi.de/media/catalog/product/l/e/le-labo-bergamote-22-eau-de-parfum-50-ml-811901024422.jpg?w=600&q=80',
  'Alexandria II': 'https://cdn.flaconi.de/media/catalog/product/x/e/xerjoff-alexandria-ii-eau-de-parfum-50-ml-8033488155032.jpg?w=600&q=80',
  'Ambre Nuit': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-ambre-nuit-eau-de-parfum-40-ml-3348901419260.jpg?w=600&q=80',
  'Interlude Man': 'https://cdn.flaconi.de/media/catalog/product/a/m/amouage-interlude-man-eau-de-parfum-100-ml-701666410133.jpg?w=600&q=80',
  'Black Afgano': 'https://cdn.flaconi.de/media/catalog/product/n/a/nasomatto-black-afgano-extrait-de-parfum-30-ml-8717774840016.jpg?w=600&q=80',
  'Dylan Blue EDT': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-toilette-30-ml-8011003825721.jpg?w=600&q=80',
  'Dylan Blue EDP': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-parfum-50-ml-8011003861279.jpg?w=600&q=80',
  'Gentleman EDT': 'https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-toilette-50-ml-3274872424999.jpg?w=600&q=80',
  'Gentleman EDP': 'https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872425026.jpg?w=600&q=80',
  'Burberry Hero EDT': 'https://cdn.flaconi.de/media/catalog/product/b/u/burberry-hero-eau-de-toilette-50-ml-3614228838016.jpg?w=600&q=80',
  'Burberry Hero EDP': 'https://cdn.flaconi.de/media/catalog/product/b/u/burberry-hero-eau-de-parfum-50-ml-3614228544498.jpg?w=600&q=80',
  'Flowerbomb EDT': 'https://cdn.flaconi.de/media/catalog/product/v/i/viktor-rolf-flowerbomb-eau-de-toilette-50-ml-3614271337894.jpg?w=600&q=80',
  'Flowerbomb EDP': 'https://cdn.flaconi.de/media/catalog/product/v/i/viktor-rolf-flowerbomb-eau-de-parfum-30-ml-3614272046290.jpg?w=600&q=80',
  'Paradoxe': 'https://cdn.flaconi.de/media/catalog/product/p/r/prada-paradoxe-eau-de-parfum-30-ml-3614273760225.jpg?w=600&q=80',
  'Nautica Voyage': 'https://cdn.flaconi.de/media/catalog/product/n/a/nautica-voyage-eau-de-toilette-50-ml-3614222549369.jpg?w=600&q=80',
  'LHomme LEau': 'https://cdn.flaconi.de/media/catalog/product/y/v/yves-saint-laurent-l-homme-eau-de-toilette-60-ml-3614271331052.jpg?w=600&q=80',
  'Spicebomb EDT': 'https://cdn.flaconi.de/media/catalog/product/v/i/viktor-rolf-spicebomb-eau-de-toilette-50-ml-3614270692178.jpg?w=600&q=80',
  'Spicebomb EDP': 'https://cdn.flaconi.de/media/catalog/product/v/i/viktor-rolf-spicebomb-extreme-eau-de-parfum-50-ml-3614272731639.jpg?w=600&q=80',
  'Naxos': 'https://cdn.flaconi.de/media/catalog/product/x/e/xerjoff-casamorati-naxos-eau-de-parfum-100-ml-8033488156220.jpg?w=600&q=80',
  'By the Fireplace': 'https://cdn.flaconi.de/media/catalog/product/m/a/maison-margiela-replica-by-the-fireplace-eau-de-toilette-30-ml-3614271281555.jpg?w=600&q=80',
  'Wanted by Night': 'https://cdn.flaconi.de/media/catalog/product/a/z/azzaro-wanted-by-night-eau-de-parfum-50-ml-3351500009978.jpg?w=600&q=80',
  '1 Million EDT': 'https://cdn.flaconi.de/media/catalog/product/p/a/paco-rabanne-1-million-eau-de-toilette-50-ml-3349668508457.jpg?w=600&q=80',
  '1 Million EDP': 'https://cdn.flaconi.de/media/catalog/product/p/a/paco-rabanne-1-million-parfum-50-ml-3349668582617.jpg?w=600&q=80',
  'Lost Cherry': 'https://cdn.flaconi.de/media/catalog/product/t/o/tom-ford-lost-cherry-eau-de-parfum-30-ml-888066098878.jpg?w=600&q=80',
  'Bitter Peach': 'https://cdn.flaconi.de/media/catalog/product/t/o/tom-ford-bitter-peach-eau-de-parfum-50-ml-888066106483.jpg?w=600&q=80',
  'Jazz Club': 'https://cdn.flaconi.de/media/catalog/product/m/a/maison-margiela-replica-jazz-club-eau-de-toilette-30-ml-3614271281494.jpg?w=600&q=80',
  'Bonbon': 'https://cdn.flaconi.de/media/catalog/product/v/i/viktor-rolf-bonbon-eau-de-parfum-30-ml-3614270412585.jpg?w=600&q=80',
  'Olympea': 'https://cdn.flaconi.de/media/catalog/product/p/a/paco-rabanne-olympea-eau-de-parfum-30-ml-3349668528042.jpg?w=600&q=80',
  'Santal 33': 'https://cdn.flaconi.de/media/catalog/product/l/e/le-labo-santal-33-eau-de-parfum-50-ml-811901024415.jpg?w=600&q=80',
  'Another 13': 'https://cdn.flaconi.de/media/catalog/product/l/e/le-labo-another-13-eau-de-parfum-50-ml-811901024521.jpg?w=600&q=80',
  'Rehab': 'https://cdn.flaconi.de/media/catalog/product/i/n/initio-rehab-eau-de-parfum-90-ml-3701415900318.jpg?w=600&q=80',
  'Molecule 01': 'https://cdn.flaconi.de/media/catalog/product/e/s/escentric-molecules-molecule-01-eau-de-toilette-30-ml-8596164000076.jpg?w=600&q=80',
  'Pegasus': 'https://cdn.flaconi.de/media/catalog/product/p/a/parfums-de-marly-pegasus-eau-de-parfum-75-ml-3700578529008.jpg?w=600&q=80',

  // --- CONCENTRATION-SPECIFIC IMAGES (products that have images but need different ones per concentration) ---
  'Sauvage EDT': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-sauvage-eau-de-toilette-60-ml-3348901250268.jpg?w=600&q=80',
  'Sauvage EDP': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-sauvage-eau-de-parfum-60-ml-3348901368209.jpg?w=600&q=80',
  'Sauvage Parfum': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-sauvage-parfum-60-ml-3348901516693.jpg?w=600&q=80',
  'Sauvage Elixir': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-sauvage-elixir-eau-de-parfum-60-ml-3348901623766.jpg?w=600&q=80',
  'Bleu EDT': 'https://cdn.flaconi.de/media/catalog/product/c/h/chanel-bleu-de-chanel-eau-de-toilette-50-ml-3145891073003.jpg?w=600&q=80',
  'Bleu EDP': 'https://cdn.flaconi.de/media/catalog/product/c/h/chanel-bleu-de-chanel-eau-de-parfum-50-ml-3145891073607.jpg?w=600&q=80',
  'Bleu Parfum': 'https://cdn.flaconi.de/media/catalog/product/c/h/chanel-bleu-de-chanel-parfum-50-ml-3145891071504.jpg?w=600&q=80',
  'BR540 EDP': 'https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg?w=600&q=80',
  'BR540 Extrait': 'https://cdn.flaconi.de/media/catalog/product/m/a/maison-francis-kurkdjian-baccarat-rouge-540-extrait-de-parfum-35-ml-3700559609354.jpg?w=600&q=80',
  'LVEB EDP': 'https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg?w=600&q=80',
  'LVEB Parfum': 'https://cdn.flaconi.de/media/catalog/product/l/a/lancome-la-vie-est-belle-parfum-50-ml-3614273919456.jpg?w=600&q=80',
  'CocoM EDT': 'https://cdn.flaconi.de/media/catalog/product/c/h/chanel-coco-mademoiselle-eau-de-toilette-50-ml-3145891164503.jpg?w=600&q=80',
  'CocoM EDP': 'https://cdn.flaconi.net/media/catalog/product/3/1/3145891165203-1_c_live.jpg?w=600&q=80',
  'AdG EDT': 'https://cdn.flaconi.net/media/catalog/product/3/3/3360372058878_c.jpg?w=600&q=80',
  'AdG EDP': 'https://cdn.flaconi.de/media/catalog/product/g/i/giorgio-armani-acqua-di-gio-eau-de-parfum-40-ml-3614272865228.jpg?w=600&q=80',
  'BlackOp EDP': 'https://cdn.flaconi.net/media/catalog/product/3/3/3365440787858-1_c_live.jpeg?w=600&q=80',
  'BlackOp Parfum': 'https://cdn.flaconi.de/media/catalog/product/y/v/yves-saint-laurent-black-opium-le-parfum-30-ml-3614273863957.jpg?w=600&q=80',
  'SWY EDT': 'https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg?w=600&q=80',
  'SWY EDP': 'https://cdn.flaconi.de/media/catalog/product/e/m/emporio-armani-stronger-with-you-intensely-eau-de-parfum-50-ml-3614272225756.jpg?w=600&q=80',
  'SWY Parfum': 'https://cdn.flaconi.de/media/catalog/product/e/m/emporio-armani-stronger-with-you-absolutely-parfum-50-ml-3614273335812.jpg?w=600&q=80',
  'GoodGirl EDP': 'https://cdn.flaconi.de/media/catalog/product/8/4/8411061041673_c.jpg?w=600&q=80',
  'GoodGirl Parfum': 'https://cdn.flaconi.de/media/catalog/product/c/a/carolina-herrera-good-girl-supreme-eau-de-parfum-50-ml-8411061926611.jpg?w=600&q=80',
  'BornInRoma EDT': 'https://cdn.flaconi.net/media/catalog/product/3/6/3614272761421.jpg?w=600&q=80',
  'BornInRoma EDP': 'https://cdn.flaconi.de/media/catalog/product/v/a/valentino-born-in-roma-intense-eau-de-parfum-50-ml-3614273672443.jpg?w=600&q=80',
  'LightBlue EDT': 'https://cdn.flaconi.net/media/catalog/product/8/0/8057971188178_c.jpeg?w=600&q=80',
  'LightBlue EDP': 'https://cdn.flaconi.de/media/catalog/product/d/o/dolce-gabbana-light-blue-eau-intense-eau-de-parfum-25-ml-3423473032793.jpg?w=600&q=80',
  'EauSauvage EDT': 'https://cdn.flaconi.net/media/catalog/product/3/3/3348900627505-1_live.jpeg?w=600&q=80',
  'EauSauvage EDP': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-eau-sauvage-eau-de-parfum-50-ml-3348901363471.jpg?w=600&q=80',
  'BrightCrystal EDT': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg?w=600&q=80',
  'BrightCrystal EDP': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-absolu-eau-de-parfum-50-ml-8011003818034.jpg?w=600&q=80',
  'OudSatin EDP': 'https://cdn.flaconi.net/media/catalog/product/3/7/3700559611418-1_c_live.jpg?w=600&q=80',
  'OudSatin Extrait': 'https://cdn.flaconi.de/media/catalog/product/m/a/maison-francis-kurkdjian-oud-satin-mood-extrait-de-parfum-35-ml-3700559612118.jpg?w=600&q=80',
  'TdH EDT': 'https://cdn.flaconi.de/media/catalog/product/h/e/hermes-terre-d-hermes---eau-de-toilette-50-ml-3346130009610.jpg?w=600&q=80',
  'TdH EDP': 'https://cdn.flaconi.de/media/catalog/product/h/e/hermes-terre-d-hermes-eau-intense-vetiver-eau-de-parfum-50-ml-3346133500015.jpg?w=600&q=80',
  'TdH Parfum': 'https://cdn.flaconi.de/media/catalog/product/h/e/hermes-terre-d-hermes-parfum-75-ml-3346131403950.jpg?w=600&q=80',
  'Boss EDT': 'https://cdn.flaconi.net/media/catalog/product/7/3/737052351100_c.jpg?w=600&q=80',
  'Boss EDP': 'https://cdn.flaconi.de/media/catalog/product/h/u/hugo-boss-boss-bottled-eau-de-parfum-50-ml-3614229828559.jpg?w=600&q=80',
  'Boss Parfum': 'https://cdn.flaconi.de/media/catalog/product/h/u/hugo-boss-boss-bottled-parfum-50-ml-3616303467630.jpg?w=600&q=80',
  'Eros EDT': 'https://cdn.flaconi.net/media/catalog/product/8/0/8011003809196_c.jpg?w=600&q=80',
  'Eros EDP': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-eros-eau-de-parfum-50-ml-8011003861804.jpg?w=600&q=80',
  'Eros Parfum': 'https://cdn.flaconi.de/media/catalog/product/v/e/versace-eros-parfum-50-ml-8011003873692.jpg?w=600&q=80',
  'Invictus EDT': 'https://cdn.flaconi.net/media/catalog/product/3/3/3349668515738-1_c_live.jpg?w=600&q=80',
  'Invictus EDP': 'https://cdn.flaconi.de/media/catalog/product/p/a/paco-rabanne-invictus-eau-de-parfum-50-ml-3349668614530.jpg?w=600&q=80',
  'MonGuerl EDT': 'https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-toilette-30-ml-3346470133198.jpg?w=600&q=80',
  'MonGuerl EDP': 'https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-parfum-30-ml-3346470131385.jpg?w=600&q=80',
  'MissDior EDT': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-miss-dior-eau-de-toilette-50-ml-3348901132886.jpg?w=600&q=80',
  'MissDior EDP': 'https://cdn.flaconi.net/media/catalog/product/3/3/3348901580069_c.jpg?w=600&q=80',
  'Chance EDT': 'https://cdn.flaconi.de/media/catalog/product/c/h/chanel-chance-eau-tendre-eau-de-toilette-35-ml-3145891263008.jpg?w=600&q=80',
  'Chance EDP': 'https://cdn.flaconi.net/media/catalog/product/3/1/3145891262605-1_c_live.jpg?w=600&q=80',
  'Si EDP': 'https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg?w=600&q=80',
  'Si Parfum': 'https://cdn.flaconi.de/media/catalog/product/g/i/giorgio-armani-si-passione-eau-de-parfum-30-ml-3614271994707.jpg?w=600&q=80',
  'Jadore EDT': 'https://cdn.flaconi.de/media/catalog/product/d/i/dior-j-adore-eau-de-toilette-50-ml-3348900852655.jpg?w=600&q=80',
  'Jadore EDP': 'https://cdn.flaconi.net/media/catalog/product/3/3/3348901738200-1_c_live.jpeg?w=600&q=80',
  'TheOne EDT': 'https://cdn.flaconi.de/media/catalog/product/d/o/dolce-gabbana-the-one-edt-eau-de-toilette-50-ml-8057971180424.jpg?w=600&q=80',
  'TheOne EDP': 'https://cdn.flaconi.net/media/catalog/product/8/0/8057971180479-1_c_live.jpeg?w=600&q=80',
  'Uomo EDT': 'https://cdn.flaconi.de/media/catalog/product/v/a/valentino-uomo-eau-de-toilette-50-ml-8411061813881.jpg?w=600&q=80',
  'Uomo EDP': 'https://cdn.flaconi.net/media/catalog/product/3/6/3614272732230_c.jpg?w=600&q=80',
  '1 Million Parfum': 'https://cdn.flaconi.de/media/catalog/product/p/a/paco-rabanne-1-million-parfum-50-ml-3349668579860.jpg?w=600&q=80',
};

async function main() {
  const entries = Object.entries(urls);
  const results = [];
  for (let i = 0; i < entries.length; i += 8) {
    const batch = entries.slice(i, i + 8);
    const batchResults = await Promise.all(batch.map(([name, url]) => testUrl(url).then(r => ({ name, ...r }))));
    results.push(...batchResults);
  }
  console.log('\n=== RESULTS ===');
  for (const r of results) {
    const icon = r.status === 200 ? '✅' : r.status === 403 ? '🔒' : '❌';
    console.log(`${icon} ${r.name.padEnd(25)} ${String(r.status).padEnd(5)}`);
  }
  console.log('\n=== SUMMARY ===');
  console.log('200:', results.filter(r => r.status === 200).length);
  console.log('403:', results.filter(r => r.status === 403).length);
  console.log('Other:', results.filter(r => r.status !== 200 && r.status !== 403).length);
}
main();
