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
      res.on('end', () => resolve({ status: res.statusCode, url, body: data }));
    }).on('error', reject);
  });
}

// Try multiple URL variants for each product
const products = [
  { name: 'Le Labo Santal 33', urls: [
    'https://www.parfumo.com/Perfumes/Le_Labo/Santal_33',
    'https://www.parfumo.com/Perfumes/Le-Labo/Santal_33',
    'https://www.parfumo.com/Perfumes/Le-Labo/Santal-33-Eau-de-Parfum',
  ]},
  { name: 'Nasomatto Black Afgano', urls: [
    'https://www.parfumo.com/Perfumes/Nasomatto/Black_Afgano',
    'https://www.parfumo.com/Perfumes/Nasomatto/Black-Afgano-Extrait-de-Parfum',
  ]},
  { name: 'Tom Ford Bitter Peach', urls: [
    'https://www.parfumo.com/Perfumes/Tom-Ford/Bitter_Peach',
    'https://www.parfumo.com/Perfumes/Tom_Ford/Bitter_Peach',
  ]},
  { name: 'Escentric Molecules Molecule 01', urls: [
    'https://www.parfumo.com/Perfumes/Escentric_Molecules/Molecule_01',
    'https://www.parfumo.com/Perfumes/Escentric-Molecules/Molecule_01',
  ]},
  { name: 'Louis Vuitton Ombre Nomade', urls: [
    'https://www.parfumo.com/Perfumes/Louis_Vuitton/Ombre_Nomade',
    'https://www.parfumo.com/Perfumes/Louis-Vuitton/Ombre_Nomade',
  ]},
  { name: 'Ariana Grande Cloud', urls: [
    'https://www.parfumo.com/Perfumes/Ariana_Grande/Cloud',
    'https://www.parfumo.com/Perfumes/Ariana-Grande/Cloud-Eau-de-Parfum',
  ]},
  { name: 'Le Labo Another 13', urls: [
    'https://www.parfumo.com/Perfumes/Le_Labo/Another_13',
    'https://www.parfumo.com/Perfumes/Le-Labo/Another_13',
  ]},
  { name: 'Le Labo Bergamote 22', urls: [
    'https://www.parfumo.com/Perfumes/Le_Labo/Bergamote_22',
    'https://www.parfumo.com/Perfumes/Le-Labo/Bergamote_22',
  ]},
  { name: 'YSL L Homme L Eau', urls: [
    'https://www.parfumo.com/Perfumes/Yves_Saint_Laurent/L_Homme_L_Eau',
    'https://www.parfumo.com/Perfumes/Yves-Saint-Laurent/L_Homme_L_Eau',
  ]},
];

(async () => {
  for (const product of products) {
    let found = false;
    for (const url of product.urls) {
      const { status, body } = await fetch(url);
      if (status === 200 && !body.includes('Oops, something went wrong')) {
        const imgMatches = body.match(/https:\/\/media\.parfumo\.com\/perfumes\/[^"'\s)>]+_1200\.[^"'\s)>]+/gi) || [];
        const uniqueImgs = [...new Set(imgMatches)].slice(0, 1);
        console.log(`${product.name} | ${status} | ${url}`);
        if (uniqueImgs.length) {
          console.log(`  IMAGE: ${uniqueImgs[0]}`);
        }
        found = true;
        break;
      }
    }
    if (!found) {
      console.log(`${product.name} | NOT FOUND on parfumo`);
    }
  }
})();
