const { db } = require('./src/database');
const { seed, seedAdmin } = require('./src/seed');
seed();
seedAdmin();
console.log('DB seeded successfully');

const total = db.prepare('SELECT COUNT(*) as c FROM artikel_konzentrationen').get().c;
const withImg = db.prepare("SELECT COUNT(*) as c FROM artikel_konzentrationen WHERE bild_url IS NOT NULL AND bild_url != ''").get().c;
const noImg = db.prepare("SELECT COUNT(*) as c FROM artikel_konzentrationen WHERE bild_url IS NULL OR bild_url = ''").get().c;
console.log(`Total concentrations: ${total}, With images: ${withImg}, Without images: ${noImg}`);

const missing = db.prepare(`
  SELECT a.name, a.marke, ak.konzentration
  FROM artikel_konzentrationen ak
  JOIN artikel a ON a.id = ak.artikel_id
  WHERE ak.bild_url IS NULL OR ak.bild_url = ''
  ORDER BY a.marke, a.name
`).all();
console.log('\nProducts still missing images:');
missing.forEach(m => console.log(`  - ${m.marke} ${m.name} (${m.konzentration})`));

// Check concentration-specific images
const diffImgs = db.prepare(`
  SELECT a.name, a.marke, ak.konzentration, ak.bild_url
  FROM artikel_konzentrationen ak
  JOIN artikel a ON a.id = ak.artikel_id
  WHERE a.id IN (
    SELECT artikel_id FROM artikel_konzentrationen
    GROUP BY artikel_id HAVING COUNT(DISTINCT bild_url) > 1
  )
  ORDER BY a.marke, a.name, ak.konzentration
`).all();
console.log('\nProducts with concentration-specific images:');
let lastProduct = '';
diffImgs.forEach(r => {
  const key = `${r.marke} ${r.name}`;
  if (key !== lastProduct) {
    console.log(`\n  ${key}:`);
    lastProduct = key;
  }
  const img = r.bild_url ? r.bild_url.substring(r.bild_url.lastIndexOf('/') + 1, r.bild_url.indexOf('?')) : 'NULL';
  console.log(`    ${r.konzentration}: ${img}`);
});
