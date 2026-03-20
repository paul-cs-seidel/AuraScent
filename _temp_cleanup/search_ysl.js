const https = require('https');

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { 
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'text/html'
      } 
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const next = res.headers.location.startsWith('http') ? res.headers.location : `https://www.parfumo.com${res.headers.location}`;
        return fetch(next).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data, url: res.headers.location || url }));
    }).on('error', reject);
  });
}

const slugs = [
  'L_Homme_L_Eau_Eau_de_Toilette',
  'LHomme_LEau_Eau_de_Toilette',
  'L_Homme_LEau_Eau_de_Toilette',
  'L_Homme_L_Eau',
  'LHomme_LEau',
  'L_Homme_LEau',
  'lhomme-leau-eau-de-toilette',
  'lhomme-l-eau-eau-de-toilette',
  'l-homme-l-eau-eau-de-toilette',
  'l-homme-leau-eau-de-toilette',
  'L_Homme_Eau_de_Toilette',
  'l-homme-eau-de-toilette',
];

(async () => {
  for (const slug of slugs) {
    const url = `https://www.parfumo.com/Perfumes/Yves_Saint_Laurent/${slug}`;
    try {
      const { status, body } = await fetch(url);
      const isError = body.includes('Oops, something went wrong') || status === 404;
      if (!isError) {
        // Found it! Extract image
        const imgMatch = body.match(/https:\/\/media\.parfumo\.com\/perfumes\/[^"'?\s]+_1200\.jpg/);
        console.log(`FOUND: ${url} (status: ${status})`);
        if (imgMatch) console.log(`IMAGE: ${imgMatch[0]}`);
        // Also check page title
        const titleMatch = body.match(/<title>([^<]+)<\/title>/);
        if (titleMatch) console.log(`TITLE: ${titleMatch[1]}`);
      } else {
        console.log(`404: ${slug}`);
      }
    } catch(e) {
      console.log(`ERROR: ${slug} - ${e.message}`);
    }
  }
  process.exit(0);
})();
