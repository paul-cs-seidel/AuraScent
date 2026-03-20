const https = require('https');

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { 
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' } 
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const next = res.headers.location.startsWith('http') ? res.headers.location : `https://www.parfumo.com${res.headers.location}`;
        return fetch(next).then(resolve).catch(reject);
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

const products = [
  { name: 'Le Labo Santal 33', urls: [
    'https://www.parfumo.com/Perfumes/Le_Labo/Santal_33',
    'https://www.parfumo.com/Perfumes/Le_Labo/Santal_33_Eau_de_Parfum',
    'https://www.parfumo.com/Perfumes/Le-Labo/Santal_33_Eau_de_Parfum',
  ]},
  { name: 'Le Labo Bergamote 22', urls: [
    'https://www.parfumo.com/Perfumes/Le_Labo/Bergamote_22',
    'https://www.parfumo.com/Perfumes/Le_Labo/Bergamote_22_Eau_de_Parfum',
  ]},
  { name: 'Tom Ford Bitter Peach', urls: [
    'https://www.parfumo.com/Perfumes/Tom_Ford/Bitter_Peach',
    'https://www.parfumo.com/Perfumes/Tom_Ford/Bitter_Peach_Eau_de_Parfum',
    'https://www.parfumo.com/Perfumes/Tom-Ford/Bitter-Peach',
  ]},
  { name: 'YSL L Homme L Eau', urls: [
    'https://www.parfumo.com/Perfumes/Yves_Saint_Laurent/L_Homme_L_Eau',
    'https://www.parfumo.com/Perfumes/Yves_Saint_Laurent/L_Homme_L_Eau_Eau_de_Toilette',
    'https://www.parfumo.com/Perfumes/Yves-Saint-Laurent/LHomme-LEau',
  ]},
];

(async () => {
  for (const product of products) {
    let found = false;
    for (const url of product.urls) {
      try {
        const { status, body } = await fetch(url);
        if (status === 200 && !body.includes('Oops, something went wrong') && !body.includes('404')) {
          const imgMatches = body.match(/https:\/\/media\.parfumo\.com\/perfumes\/[^"'\s)>]+_1200\.[^"'\s)>]+/gi) || [];
          const uniqueImgs = [...new Set(imgMatches)].slice(0, 1);
          console.log(`FOUND: ${product.name} | ${url}`);
          if (uniqueImgs.length) console.log(`  IMAGE: ${uniqueImgs[0]}`);
          found = true;
          break;
        }
      } catch(e) {}
    }
    if (!found) console.log(`NOT FOUND: ${product.name}`);
  }
  process.exit(0);
})();
