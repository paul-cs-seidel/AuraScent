/**
 * find-all-images.js
 * Tests CDN URLs for all 77 perfumes using known EAN codes.
 * CDN direct access works from Node.js (no bot protection).
 * Run: node find-all-images.js
 */
const https = require('https');
const fs = require('fs');

/* ── CONFIRMED CDN URLs (already verified) ──────────────────── */
const CONFIRMED = {
  'dior-sauvage':              'https://cdn.flaconi.net/media/catalog/product/3/3/3348901520195-1_c_live.jpeg?w=600&q=80',
  'chanel-bleu-de-chanel':     'https://cdn.flaconi.net/media/catalog/product/3/1/3145891073508-1_c_live.jpg?w=600&q=80',
  'creed-aventus':             'https://cdn.flaconi.net/media/catalog/product/3/5/3508440000651_c.jpeg?w=600&q=80',
  'mfk-baccarat-rouge-540':    'https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg?w=600&q=80',
  'lancome-la-vie-est-belle':  'https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg?w=600&q=80',
  'chanel-coco-mademoiselle':  'https://cdn.flaconi.net/media/catalog/product/3/1/3145891165203-1_c_live.jpg?w=600&q=80',
  'armani-acqua-di-gio':       'https://cdn.flaconi.net/media/catalog/product/3/3/3360372058878_c.jpg?w=600&q=80',
  'ysl-black-opium':           'https://cdn.flaconi.net/media/catalog/product/3/3/3365440787858-1_c_live.jpeg?w=600&q=80',
  'tom-ford-tobacco-vanille':  'https://cdn.flaconi.net/media/catalog/product/8/8/888066080705-1_c_live.jpeg?w=600&q=80',
  'dior-hypnotic-poison':      'https://cdn.flaconi.net/media/catalog/product/3/3/3348900378551-1_live.jpeg?w=600&q=80',
  'jpg-le-male-le-parfum':     'https://cdn.flaconi.net/media/catalog/product/8/4/8435415032278-1_c_live.jpg?w=600&q=80',
  'carolina-herrera-good-girl': 'https://cdn.flaconi.de/media/catalog/product/8/4/8411061041673_c.jpg?w=600&q=80',
  'tom-ford-oud-wood':         'https://cdn.flaconi.net/media/catalog/product/8/8/888066024099-1_live.jpeg?w=600&q=80',
  'chanel-chance-eau-tendre':  'https://cdn.flaconi.net/media/catalog/product/3/1/3145891262605-1_c_live.jpg?w=600&q=80',
  'marc-jacobs-daisy':         'https://cdn.flaconi.net/media/catalog/product/0/3/031655513034_c.jpg?w=600&q=80',
  'davidoff-cool-water':       'https://cdn.flaconi.net/media/catalog/product/3/4/3414202000572_c.jpg?w=600&q=80',
  'paco-rabanne-invictus':     'https://cdn.flaconi.net/media/catalog/product/3/3/3349668515738-1_c_live.jpg?w=600&q=80',
  'kilian-love-dont-be-shy':   'https://cdn.flaconi.net/media/catalog/product/3/7/3700550218289-1_c_live.jpeg?w=600&q=80',
  'dg-light-blue':             'https://cdn.flaconi.net/media/catalog/product/8/0/8057971188178_c.jpeg?w=600&q=80',
  'versace-bright-crystal':    'https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg?w=600&q=80',
  'armani-si':                 'https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg?w=600&q=80',
};

/* ── EAN CANDIDATES for remaining products ──────────────────── */
const TO_TEST = [
  { key: 'armani-stronger-with-you',     eans: ['3605522029224','3605522040892','3614273673457'] },
  { key: 'mugler-angel',                 eans: ['3439600056563','3439600054163','3439602504406','3439600058864'] },
  { key: 'valentino-born-in-roma',       eans: ['3614273261401','3614272732215','3614273672344'] },
  { key: 'ariana-grande-cloud',          eans: ['812256022725','812256023395','850034240015'] },
  { key: 'ck-one',                       eans: ['088300607433','3616301030164','3607342118980'] },
  { key: 'tom-ford-neroli-portofino',    eans: ['888066041535','888066024088','888066107043'] },
  { key: 'dior-eau-sauvage',             eans: ['3348901063530','3348900000667','3348900076099'] },
  { key: 'issey-miyake-leau-dissey',     eans: ['3423470481204','3423474893256','3423478400351'] },
  { key: 'le-labo-bergamote-22',         eans: ['842185115854','842185115892','842857017411'] },
  { key: 'clinique-happy',               eans: ['020714157449','020714155551','020714908577'] },
  { key: 'xerjoff-alexandria-ii',        eans: ['8033488155209','8033488153199','8033488150198'] },
  { key: 'mfk-grand-soir',              eans: ['3700559604014','3700559608807','3700559612804'] },
  { key: 'dior-ambre-nuit',             eans: ['3348901191081','3348901515659','3348900062580'] },
  { key: 'amouage-interlude-man',        eans: ['701666131618','0701666131618','7640171190266'] },
  { key: 'nasomatto-black-afgano',       eans: ['8717774840016','8717774840030','871777484000'] },
  { key: 'mfk-oud-satin-mood',          eans: ['3700559608012','3700559613009','3700559612002'] },
  { key: 'pdm-layton',                  eans: ['3700578503305','3700578500304','3700578520302'] },
  { key: 'versace-dylan-blue',          eans: ['8011003826254','8011003826230','8011003825844'] },
  { key: 'hermes-terre-dhermes',        eans: ['3346130002710','3346131401628','3346130009603'] },
  { key: 'dior-homme-intense',          eans: ['3348901001084','3348901001121','3348900838178'] },
  { key: 'hugo-boss-bottled',           eans: ['737052351100','3614228837880','3614227786332'] },
  { key: 'montblanc-explorer',          eans: ['3386460101493','3386460101745','3386460128148'] },
  { key: 'lalique-encre-noire',         eans: ['7640111493693','3454960010901','7640171191133'] },
  { key: 'givenchy-gentleman',          eans: ['3274872424999','3274872422995','3274872425040'] },
  { key: 'guerlain-mon-guerlain',       eans: ['3346470134799','3346470131798','3346470135499'] },
  { key: 'dior-miss-dior',             eans: ['3348901631365','3348901632346','3348901580069'] },
  { key: 'viktor-rolf-flowerbomb',     eans: ['3360374000054','3605521036827','3614272046337'] },
  { key: 'dior-jadore',                eans: ['3348900417878','3348901237048','3348900417038'] },
  { key: 'chloe-edp',                  eans: ['3607342635838','3614225085123','3616302966684'] },
  { key: 'armani-acqua-di-gio-profondo', eans: ['3614272865228','3614272865235','3614273953573'] },
  { key: 'versace-eros',               eans: ['8011003813834','8011003809219','8011003838257'] },
  { key: 'azzaro-chrome',              eans: ['3351500020416','3351500958009','3351500920174'] },
  { key: 'nautica-voyage',             eans: ['3614220030432','3614225020889','3607345397009'] },
  { key: 'ysl-lhomme-leau',            eans: ['3614271341433','3614271324733','3365440787803'] },
  { key: 'viktor-rolf-spicebomb',      eans: ['3605521732521','3605522069428','3614270130090'] },
  { key: 'xerjoff-naxos',              eans: ['8033488155100','8033488154530','8033488153298'] },
  { key: 'dg-the-one',                 eans: ['8057971180646','3423473021261','8057971183555'] },
  { key: 'margiela-by-the-fireplace',  eans: ['3614271677143','3614270562556','3614271994653'] },
  { key: 'azzaro-wanted-by-night',     eans: ['3351500013258','3351500013241','3351500016624'] },
  { key: 'paco-rabanne-1-million',     eans: ['3349668562930','3349668515233','3349668578207'] },
  { key: 'valentino-uomo',             eans: ['8411061715260','8411061770559','8411061813966'] },
  { key: 'tom-ford-lost-cherry',       eans: ['888066098427','888066098434','888066098441'] },
  { key: 'tom-ford-bitter-peach',      eans: ['888066106569','888066106521','888066106545'] },
  { key: 'margiela-jazz-club',         eans: ['3614271677082','3614270562457','3614271994790'] },
  { key: 'jpg-scandal',                eans: ['8435415022002','8435415017510','8435415066853'] },
  { key: 'viktor-rolf-bonbon',         eans: ['3605521879028','3605521879011','3614272046177'] },
  { key: 'paco-rabanne-olympea',       eans: ['3349668530618','3349668528790','3349668578115'] },
  { key: 'le-labo-santal-33',          eans: ['842185115823','842185115830','842857017350'] },
  { key: 'le-labo-another-13',         eans: ['842185115861','842185115878','842857017312'] },
  { key: 'initio-rehab',               eans: ['3701415900011','3701415900035','3701415900059'] },
  { key: 'nishane-hacivat',            eans: ['8681008055463','8681008055487','8681008055470'] },
  { key: 'nishane-ani',                eans: ['8681008055388','8681008055432','8681008055401'] },
  { key: 'escentric-molecules-molecule-01', eans: ['5060103310289','5060103310296','5060103310272'] },
  { key: 'amouage-reflection-man',     eans: ['701666410201','0701666410201','7640171191690'] },
  { key: 'pdm-pegasus',               eans: ['3700578530301','3700578500059','3700578520401'] },
  { key: 'lv-ombre-nomade',           eans: [] }, // Not available on Flaconi
];

/* ── CDN URL patterns ───────────────────────────────────────── */
function buildUrls(ean) {
  const d1 = ean[0], d2 = ean[1];
  const base = (host) => `https://${host}/media/catalog/product/${d1}/${d2}/`;
  return [
    base('cdn.flaconi.net') + `${ean}_c.jpeg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}_c.jpg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1_c_live.jpeg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1_c_live.jpg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1_live.jpeg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1_live.jpg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1.jpg?w=600&q=80`,
    base('cdn.flaconi.net') + `${ean}-1.jpeg?w=600&q=80`,
    base('cdn.flaconi.de') + `${ean}_c.jpeg?w=600&q=80`,
    base('cdn.flaconi.de') + `${ean}_c.jpg?w=600&q=80`,
    base('cdn.flaconi.de') + `${ean}-1_c_live.jpeg?w=600&q=80`,
    base('cdn.flaconi.de') + `${ean}-1_c_live.jpg?w=600&q=80`,
  ];
}

function headCheck(url) {
  return new Promise(resolve => {
    const u = new URL(url);
    const opts = { method: 'HEAD', hostname: u.hostname, path: u.pathname + u.search, timeout: 5000 };
    const req = https.request(opts, res => resolve({ url, status: res.statusCode }));
    req.on('error', () => resolve({ url, status: 0 }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 0 }); });
    req.end();
  });
}

async function findImage(product) {
  for (const ean of product.eans) {
    const urls = buildUrls(ean);
    // Test all patterns for this EAN in parallel
    const results = await Promise.all(urls.map(headCheck));
    const ok = results.find(r => r.status === 200);
    if (ok) return { key: product.key, ean, url: ok.url, status: 'ok' };
  }
  return { key: product.key, ean: null, url: null, status: 'not_found' };
}

async function main() {
  console.log(`\n=== Testing CDN URLs for ${TO_TEST.length} products ===\n`);
  
  const allResults = { ...CONFIRMED };
  const notFound = [];
  
  // Process 5 products at a time to avoid overwhelming CDN
  for (let i = 0; i < TO_TEST.length; i += 5) {
    const batch = TO_TEST.slice(i, i + 5);
    const results = await Promise.all(batch.map(findImage));
    
    for (const r of results) {
      if (r.status === 'ok') {
        allResults[r.key] = r.url;
        console.log(`✅ ${r.key}: ${r.ean} → ${r.url.split('/').pop().split('?')[0]}`);
      } else {
        notFound.push(r.key);
        console.log(`❌ ${r.key}: not found`);
      }
    }
  }
  
  const total = Object.keys(allResults).length;
  console.log(`\n=== Results: ${total}/77 found, ${notFound.length} missing ===`);
  if (notFound.length > 0) console.log(`Missing: ${notFound.join(', ')}`);
  
  // Write results
  fs.writeFileSync('all-image-urls.json', JSON.stringify(allResults, null, 2));
  console.log('\nWritten to all-image-urls.json');
  
  // Also write not-found list for follow-up
  if (notFound.length > 0) {
    fs.writeFileSync('missing-images.json', JSON.stringify(notFound, null, 2));
    console.log('Missing products written to missing-images.json');
  }
}

main().catch(console.error);
