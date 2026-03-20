const https = require('https');
const http = require('http');

function fetch(url) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetch(res.headers.location).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

const searches = [
  { name: 'Ariana Grande Cloud', q: 'Ariana Grande Cloud' },
  { name: 'Escentric Molecules Molecule 01', q: 'Escentric Molecules Molecule' },
  { name: 'Le Labo Santal 33', q: 'Le Labo Santal' },
  { name: 'Le Labo Another 13', q: 'Le Labo Another' },
  { name: 'Le Labo Bergamote 22', q: 'Le Labo Bergamote' },
  { name: 'Nasomatto Black Afgano', q: 'Nasomatto Black Afgano' },
  { name: 'Tom Ford Bitter Peach', q: 'Tom Ford Bitter Peach' },
  { name: 'Louis Vuitton Ombre Nomade', q: 'Louis Vuitton Ombre Nomade' },
  { name: 'YSL L Homme L Eau', q: 'Yves Saint Laurent L Homme L Eau' },
];

async function searchFlaconi(search) {
  const url = `https://www.flaconi.de/suche/?q=${encodeURIComponent(search.q)}`;
  try {
    const html = await fetch(url);
    // Look for product links
    const linkMatches = html.match(/href="\/[^"]*\.(html|htm)"/gi) || [];
    const productLinks = linkMatches.filter(l => 
      !l.includes('/suche/') && !l.includes('/account/') && !l.includes('/warenkorb/')
    ).slice(0, 3);
    
    // Look for image URLs in CDN
    const imgMatches = html.match(/https:\/\/cdn\.flaconi\.(de|net)\/media\/catalog\/product\/[^"'\s)]+/gi) || [];
    const uniqueImgs = [...new Set(imgMatches)].slice(0, 3);
    
    console.log(`\n--- ${search.name} ---`);
    console.log(`URL: ${url}`);
    console.log(`Product links found: ${productLinks.length}`);
    productLinks.forEach(l => console.log(`  ${l}`));
    console.log(`CDN images found: ${uniqueImgs.length}`);
    uniqueImgs.forEach(i => console.log(`  ${i}`));
  } catch (e) {
    console.log(`\n--- ${search.name} --- ERROR: ${e.message}`);
  }
}

(async () => {
  for (const search of searches) {
    await searchFlaconi(search);
  }
})();
