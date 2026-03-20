const https = require('https');

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { 
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'de-DE,de;q=0.9,en;q=0.8'
      } 
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const next = res.headers.location.startsWith('http') ? res.headers.location : `https://www.parfumo.de${res.headers.location}`;
        return fetch(next).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

const products = [
  { name: 'Ariana Grande Cloud', search: 'Cloud Ariana Grande' },
  { name: 'Escentric Molecules Molecule 01', search: 'Molecule 01' },
  { name: 'Le Labo Santal 33', search: 'Santal 33 Le Labo' },
  { name: 'Le Labo Another 13', search: 'Another 13 Le Labo' },
  { name: 'Le Labo Bergamote 22', search: 'Bergamote 22 Le Labo' },
  { name: 'Nasomatto Black Afgano', search: 'Black Afgano Nasomatto' },
  { name: 'Tom Ford Bitter Peach', search: 'Bitter Peach Tom Ford' },
  { name: 'Louis Vuitton Ombre Nomade', search: 'Ombre Nomade Louis Vuitton' },
  { name: 'YSL L Homme L Eau', search: 'L Homme L Eau Yves Saint Laurent' },
];

async function searchParfumo(product) {
  const url = `https://www.parfumo.de/s_${encodeURIComponent(product.search)}`;
  try {
    const { status, body } = await fetch(url);
    
    // Find parfumo product image URLs
    const imgMatches = body.match(/https:\/\/media\.parfumo\.com\/perfumes\/[^"'\s)]+/gi) || [];
    const uniqueImgs = [...new Set(imgMatches)].filter(u => u.includes('_1200')).slice(0, 2);
    
    // Find parfumo product links
    const linkMatches = body.match(/href="\/Parfums\/[^"]+"/gi) || [];
    const productLinks = [...new Set(linkMatches)].slice(0, 3);
    
    console.log(`\n--- ${product.name} ---`);
    console.log(`Status: ${status}`);
    console.log(`Images: ${uniqueImgs.length}`);
    uniqueImgs.forEach(i => console.log(`  ${i}`));
    console.log(`Links: ${productLinks.length}`);
    productLinks.forEach(l => console.log(`  ${l}`));
  } catch (e) {
    console.log(`\n--- ${product.name} --- ERROR: ${e.message}`);
  }
}

(async () => {
  for (const p of products) {
    await searchParfumo(p);
  }
})();
