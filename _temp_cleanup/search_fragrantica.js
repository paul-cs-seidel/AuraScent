const https = require('https');
const http = require('http');

function fetch(url) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    mod.get(url, { 
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5'
      } 
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const next = res.headers.location.startsWith('http') ? res.headers.location : new URL(res.headers.location, url).href;
        return fetch(next).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data, url }));
    }).on('error', reject);
  });
}

// Try fragrantica search
const products = [
  { name: 'Le Labo Santal 33', search: 'santal+33+le+labo' },
  { name: 'Le Labo Bergamote 22', search: 'bergamote+22+le+labo' },
  { name: 'Tom Ford Bitter Peach', search: 'bitter+peach+tom+ford' },
  { name: 'YSL L Homme L Eau', search: 'l+homme+l+eau+yves+saint+laurent' },
];

(async () => {
  for (const p of products) {
    try {
      // Try fragrantica search
      const searchUrl = `https://www.fragrantica.com/search/?query=${p.search}`;
      const { status, body } = await fetch(searchUrl);
      
      // Extract perfume links and images
      const perfumeLinks = body.match(/\/perfume\/[^"'\s>]+\.html/gi) || [];
      const uniqueLinks = [...new Set(perfumeLinks)].slice(0, 5);
      
      // Extract image URLs
      const imgMatches = body.match(/https?:\/\/fimgs\.net\/[^"'\s)>]+/gi) || [];
      const uniqueImgs = [...new Set(imgMatches)].slice(0, 5);
      
      console.log(`\n=== ${p.name} === (status: ${status})`);
      console.log(`Perfume links (${uniqueLinks.length}):`);
      uniqueLinks.forEach(l => console.log(`  ${l}`));
      console.log(`Images (${uniqueImgs.length}):`);
      uniqueImgs.forEach(i => console.log(`  ${i}`));
      
      if (uniqueLinks.length === 0 && uniqueImgs.length === 0) {
        // Show a snippet of the body for debugging
        const snippet = body.substring(0, 500);
        console.log(`Body snippet: ${snippet}`);
      }
    } catch(e) {
      console.log(`\n=== ${p.name} === ERROR: ${e.message}`);
    }
  }
  process.exit(0);
})();
