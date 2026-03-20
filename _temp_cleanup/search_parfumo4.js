const https = require('https');

function fetch(url, followRedirects = true) {
  return new Promise((resolve, reject) => {
    https.get(url, { 
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/json'
      } 
    }, (res) => {
      if (followRedirects && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const next = res.headers.location.startsWith('http') ? res.headers.location : `https://www.parfumo.com${res.headers.location}`;
        return fetch(next, followRedirects).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

// Try parfumo search/autocomplete API
const products = [
  { name: 'Le Labo Santal 33', search: 'Santal 33' },
  { name: 'Le Labo Bergamote 22', search: 'Bergamote 22' },
  { name: 'Tom Ford Bitter Peach', search: 'Bitter Peach' },
  { name: 'YSL L Homme L Eau', search: "L'Homme L'Eau YSL" },
];

(async () => {
  for (const p of products) {
    // Try parfumo search
    const searchUrl = `https://www.parfumo.com/search?query=${encodeURIComponent(p.search)}`;
    try {
      const { status, body } = await fetch(searchUrl);
      // Look for perfume page links in search results
      const linkMatches = body.match(/\/Perfumes\/[^"'\s>]+/gi) || [];
      const perfumeLinks = [...new Set(linkMatches)].filter(l => !l.includes('/Tops/') && !l.includes('/Dupes')).slice(0, 5);
      
      // Look for image URLs
      const imgMatches = body.match(/https:\/\/media\.parfumo\.com\/perfumes\/[^"'\s)>]+/gi) || [];
      const uniqueImgs = [...new Set(imgMatches)].slice(0, 3);
      
      console.log(`\n--- ${p.name} --- (status: ${status})`);
      console.log(`Links: ${perfumeLinks.join('\n       ')}`);
      console.log(`Images: ${uniqueImgs.join('\n        ')}`);
    } catch(e) {
      console.log(`\n--- ${p.name} --- ERROR: ${e.message}`);
    }
  }
  process.exit(0);
})();
