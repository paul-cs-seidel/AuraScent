/**
 * Fetch all missing product images and concentration-specific images from Flaconi.
 * Also finds concentration-specific image URLs for multi-concentration products.
 */

const fs = require('fs');

// Map of product names to Flaconi page URLs
// For missing images AND for concentration-specific images
const PRODUCTS = [
  // === MISSING IMAGES ENTIRELY ===
  { name: 'Angel', brand: 'Mugler', urls: [
    'https://www.flaconi.de/parfum/mugler/angel/mugler-angel-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/mugler/angel/mugler-angel-eau-de-toilette.html',
  ]},
  { name: 'Cloud', brand: 'Ariana Grande', urls: [
    'https://www.flaconi.de/parfum/ariana-grande/cloud/ariana-grande-cloud-eau-de-parfum.html',
  ]},
  { name: 'Neroli Portofino', brand: 'Tom Ford', urls: [
    'https://www.flaconi.de/parfum/tom-ford/private-blend/tom-ford-private-blend-neroli-portofino-eau-de-parfum.html',
  ]},
  { name: "L'Eau d'Issey", brand: 'Issey Miyake', urls: [
    'https://www.flaconi.de/parfum/issey-miyake/l-eau-d-issey/issey-miyake-l-eau-d-issey-eau-de-toilette.html',
    'https://www.flaconi.de/parfum/issey-miyake/l-eau-d-issey/issey-miyake-l-eau-d-issey-eau-de-parfum.html',
  ]},
  { name: 'Bergamote 22', brand: 'Le Labo', urls: [
    'https://www.flaconi.de/parfum/le-labo/bergamote/le-labo-bergamote-22-eau-de-parfum.html',
  ]},
  { name: 'Ombré Nomade', brand: 'Louis Vuitton', urls: [] }, // LV not on Flaconi
  { name: 'Alexandria II', brand: 'Xerjoff', urls: [
    'https://www.flaconi.de/parfum/xerjoff/alexandria/xerjoff-alexandria-ii-parfum.html',
  ]},
  { name: 'Ambre Nuit', brand: 'Dior', urls: [
    'https://www.flaconi.de/parfum/dior/la-collection-privee/dior-la-collection-privee-ambre-nuit-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/dior/privee/dior-privee-ambre-nuit-eau-de-parfum.html',
  ]},
  { name: 'Interlude Man', brand: 'Amouage', urls: [
    'https://www.flaconi.de/parfum/amouage/interlude/amouage-interlude-man-eau-de-parfum.html',
  ]},
  { name: 'Black Afgano', brand: 'Nasomatto', urls: [
    'https://www.flaconi.de/parfum/nasomatto/black-afgano/nasomatto-black-afgano-parfum.html',
  ]},
  { name: 'Dylan Blue', brand: 'Versace', urls: [
    'https://www.flaconi.de/parfum/versace/dylan-blue/versace-dylan-blue-eau-de-toilette.html',
    'https://www.flaconi.de/parfum/versace/dylan-blue/versace-dylan-blue-eau-de-parfum.html',
  ]},
  { name: 'Gentleman', brand: 'Givenchy', urls: [
    'https://www.flaconi.de/parfum/givenchy/gentleman/givenchy-gentleman-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/givenchy/gentleman/givenchy-gentleman-eau-de-toilette.html',
  ]},
  { name: 'Burberry Hero', brand: 'Burberry', urls: [
    'https://www.flaconi.de/parfum/burberry/hero/burberry-hero-eau-de-toilette.html',
    'https://www.flaconi.de/parfum/burberry/hero/burberry-hero-eau-de-parfum.html',
  ]},
  { name: 'Flowerbomb', brand: 'Viktor & Rolf', urls: [
    'https://www.flaconi.de/parfum/viktor-rolf/flowerbomb/viktor-rolf-flowerbomb-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/viktor-rolf/flowerbomb/viktor-rolf-flowerbomb-eau-de-toilette.html',
  ]},
  { name: 'Paradoxe Le Parfum', brand: 'Prada', urls: [
    'https://www.flaconi.de/parfum/prada/paradoxe/prada-paradoxe-le-parfum.html',
    'https://www.flaconi.de/parfum/prada/paradoxe/prada-paradoxe-parfum.html',
  ]},
  { name: 'Nautica Voyage', brand: 'Nautica', urls: [
    'https://www.flaconi.de/parfum/nautica/voyage/nautica-voyage-eau-de-toilette.html',
  ]},
  { name: "L'Homme L'Eau", brand: 'YSL', urls: [
    'https://www.flaconi.de/parfum/yves-saint-laurent/l-homme/yves-saint-laurent-l-homme-l-eau-eau-de-toilette.html',
  ]},
  { name: 'Spicebomb', brand: 'Viktor & Rolf', urls: [
    'https://www.flaconi.de/parfum/viktor-rolf/spicebomb/viktor-rolf-spicebomb-eau-de-toilette.html',
    'https://www.flaconi.de/parfum/viktor-rolf/spicebomb/viktor-rolf-spicebomb-eau-de-parfum.html',
  ]},
  { name: 'Naxos', brand: 'Xerjoff', urls: [
    'https://www.flaconi.de/parfum/xerjoff/v/xerjoff-v-naxos-eau-de-parfum.html',
  ]},
  { name: 'By the Fireplace', brand: 'Maison Margiela', urls: [
    'https://www.flaconi.de/parfum/maison-margiela/replica/maison-margiela-replica-by-the-fireplace-eau-de-toilette.html',
  ]},
  { name: 'Wanted by Night', brand: 'Azzaro', urls: [
    'https://www.flaconi.de/parfum/azzaro/wanted/azzaro-wanted-by-night-eau-de-parfum.html',
  ]},
  { name: '1 Million', brand: 'Paco Rabanne', urls: [
    'https://www.flaconi.de/parfum/paco-rabanne/1-million/paco-rabanne-1-million-eau-de-toilette.html',
    'https://www.flaconi.de/parfum/paco-rabanne/1-million/paco-rabanne-1-million-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/paco-rabanne/1-million/paco-rabanne-1-million-parfum.html',
  ]},
  { name: 'Lost Cherry', brand: 'Tom Ford', urls: [
    'https://www.flaconi.de/parfum/tom-ford/private-blend/tom-ford-private-blend-lost-cherry-eau-de-parfum.html',
  ]},
  { name: 'Bitter Peach', brand: 'Tom Ford', urls: [
    'https://www.flaconi.de/parfum/tom-ford/private-blend/tom-ford-private-blend-bitter-peach-eau-de-parfum.html',
  ]},
  { name: 'Jazz Club', brand: 'Maison Margiela', urls: [
    'https://www.flaconi.de/parfum/maison-margiela/replica/maison-margiela-replica-jazz-club-eau-de-toilette.html',
  ]},
  { name: 'Bonbon', brand: 'Viktor & Rolf', urls: [
    'https://www.flaconi.de/parfum/viktor-rolf/bonbon/viktor-rolf-bonbon-eau-de-parfum.html',
  ]},
  { name: 'Olympéa', brand: 'Paco Rabanne', urls: [
    'https://www.flaconi.de/parfum/paco-rabanne/olympea/paco-rabanne-olympea-eau-de-parfum.html',
  ]},
  { name: 'Santal 33', brand: 'Le Labo', urls: [
    'https://www.flaconi.de/parfum/le-labo/santal/le-labo-santal-33-eau-de-parfum.html',
  ]},
  { name: 'Another 13', brand: 'Le Labo', urls: [
    'https://www.flaconi.de/parfum/le-labo/another/le-labo-another-13-eau-de-parfum.html',
  ]},
  { name: 'Rehab', brand: 'Initio', urls: [
    'https://www.flaconi.de/parfum/initio/rehab/initio-rehab-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/initio-parfums-prives/rehab/initio-parfums-prives-rehab-eau-de-parfum.html',
  ]},
  { name: 'Molecule 01', brand: 'Escentric Molecules', urls: [
    'https://www.flaconi.de/parfum/escentric-molecules/molecule/escentric-molecules-molecule-01-eau-de-toilette.html',
  ]},
  { name: 'Pegasus', brand: 'Parfums de Marly', urls: [
    'https://www.flaconi.de/parfum/parfums-de-marly/pegasus/parfums-de-marly-pegasus-eau-de-parfum.html',
  ]},

  // === CONCENTRATION-SPECIFIC IMAGES (products that already have a base image but need per-conz images) ===
  { name: 'Bleu de Chanel EDT', brand: 'Chanel', urls: [
    'https://www.flaconi.de/parfum/chanel/bleu-de-chanel/chanel-bleu-de-chanel-eau-de-toilette.html',
  ]},
  { name: 'Bleu de Chanel EDP', brand: 'Chanel', urls: [
    'https://www.flaconi.de/parfum/chanel/bleu-de-chanel/chanel-bleu-de-chanel-eau-de-parfum.html',
  ]},
  { name: 'Bleu de Chanel Parfum', brand: 'Chanel', urls: [
    'https://www.flaconi.de/parfum/chanel/bleu-de-chanel/chanel-bleu-de-chanel-parfum.html',
  ]},
  { name: 'Baccarat Rouge 540 Extrait', brand: 'MFK', urls: [
    'https://www.flaconi.de/parfum/maison-francis-kurkdjian/baccarat-rouge-540/maison-francis-kurkdjian-baccarat-rouge-540-extrait-de-parfum.html',
  ]},
  { name: 'La Vie Est Belle Parfum', brand: 'Lancôme', urls: [
    'https://www.flaconi.de/parfum/lancome/la-vie-est-belle/lancome-la-vie-est-belle-parfum.html',
    'https://www.flaconi.de/parfum/lancome/la-vie-est-belle/lancome-la-vie-est-belle-le-parfum.html',
  ]},
  { name: 'Coco Mademoiselle EDT', brand: 'Chanel', urls: [
    'https://www.flaconi.de/parfum/chanel/coco-mademoiselle/chanel-coco-mademoiselle-eau-de-toilette.html',
  ]},
  { name: 'Acqua di Giò EDP', brand: 'Armani', urls: [
    'https://www.flaconi.de/parfum/giorgio-armani/acqua-di-gio/giorgio-armani-acqua-di-gio-eau-de-parfum.html',
  ]},
  { name: 'Black Opium Parfum', brand: 'YSL', urls: [
    'https://www.flaconi.de/parfum/yves-saint-laurent/black-opium/yves-saint-laurent-black-opium-le-parfum.html',
    'https://www.flaconi.de/parfum/yves-saint-laurent/black-opium/yves-saint-laurent-black-opium-parfum.html',
  ]},
  { name: 'Stronger With You EDT', brand: 'Armani', urls: [
    'https://www.flaconi.de/parfum/emporio-armani/stronger-with-you/emporio-armani-stronger-with-you-eau-de-toilette.html',
  ]},
  { name: 'Stronger With You EDP', brand: 'Armani', urls: [
    'https://www.flaconi.de/parfum/emporio-armani/stronger-with-you/emporio-armani-stronger-with-you-absolutely-parfum.html',
  ]},
  { name: 'Light Blue EDP', brand: 'D&G', urls: [
    'https://www.flaconi.de/parfum/dolce-gabbana/light-blue/dolce-gabbana-light-blue-eau-de-parfum.html',
  ]},
  { name: 'Eros EDP', brand: 'Versace', urls: [
    'https://www.flaconi.de/parfum/versace/eros/versace-eros-eau-de-parfum.html',
  ]},
  { name: 'Eros Parfum', brand: 'Versace', urls: [
    'https://www.flaconi.de/parfum/versace/eros/versace-eros-parfum.html',
  ]},
  { name: "Terre d'Hermès EDP", brand: 'Hermès', urls: [
    'https://www.flaconi.de/parfum/hermes/terre-d-hermes/hermes-terre-d-hermes-eau-intense-vetiver-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/hermes/terre-d-hermes/hermes-terre-d-hermes-eau-de-parfum.html',
  ]},
  { name: "Terre d'Hermès Parfum", brand: 'Hermès', urls: [
    'https://www.flaconi.de/parfum/hermes/terre-d-hermes/hermes-terre-d-hermes-parfum.html',
  ]},
  { name: 'Boss Bottled EDP', brand: 'Hugo Boss', urls: [
    'https://www.flaconi.de/parfum/hugo-boss/boss-bottled/hugo-boss-boss-bottled-eau-de-parfum.html',
  ]},
  { name: 'Boss Bottled Parfum', brand: 'Hugo Boss', urls: [
    'https://www.flaconi.de/parfum/hugo-boss/boss-bottled/hugo-boss-boss-bottled-parfum.html',
  ]},
  { name: 'Good Girl Parfum', brand: 'Carolina Herrera', urls: [
    'https://www.flaconi.de/parfum/carolina-herrera/good-girl/carolina-herrera-good-girl-supreme-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/carolina-herrera/good-girl/carolina-herrera-good-girl-le-parfum.html',
  ]},
  { name: 'Born in Roma EDT', brand: 'Valentino', urls: [
    'https://www.flaconi.de/parfum/valentino/uomo-born-in-roma/valentino-uomo-born-in-roma-eau-de-toilette.html',
  ]},
  { name: 'Born in Roma EDP', brand: 'Valentino', urls: [
    'https://www.flaconi.de/parfum/valentino/uomo-born-in-roma/valentino-uomo-born-in-roma-eau-de-parfum.html',
  ]},
  { name: 'Oud Satin Mood Extrait', brand: 'MFK', urls: [
    'https://www.flaconi.de/parfum/maison-francis-kurkdjian/oud-satin-mood/maison-francis-kurkdjian-oud-satin-mood-extrait-de-parfum.html',
  ]},
  { name: 'Invictus EDP', brand: 'Paco Rabanne', urls: [
    'https://www.flaconi.de/parfum/paco-rabanne/invictus/paco-rabanne-invictus-eau-de-parfum.html',
  ]},
  { name: 'The One EDP', brand: 'D&G', urls: [
    'https://www.flaconi.de/parfum/dolce-gabbana/the-one/dolce-gabbana-the-one-eau-de-parfum.html',
    'https://www.flaconi.de/parfum/dolce-gabbana/the-one-for-men/dolce-gabbana-the-one-for-men-eau-de-parfum.html',
  ]},
];

async function fetchPage(url) {
  try {
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'text/html',
        'Accept-Language': 'de-DE,de;q=0.9',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
    });
    if (!resp.ok) return { url, status: resp.status, html: null };
    const html = await resp.text();
    return { url, status: resp.status, html };
  } catch (e) {
    return { url, status: 'error', html: null, error: e.message };
  }
}

function extractImageUrl(html) {
  // Look for the main product image (Produktbild 1)
  const patterns = [
    /!\[Produktbild 1[^\]]*\]\((https:\/\/cdn\.flaconi\.[^)]+)\)/,
    /src="(https:\/\/cdn\.flaconi\.net\/media\/catalog\/product\/[^"]+)"/,
    /src="(https:\/\/cdn\.flaconi\.de\/media\/catalog\/product\/[^"]+)"/,
    /"(https:\/\/cdn\.flaconi\.net\/media\/catalog\/product\/[^"]*-1(?:_c)?_live\.[^"]+)"/,
    /"(https:\/\/cdn\.flaconi\.de\/media\/catalog\/product\/[^"]+\.jpg\?[^"]+)"/,
  ];
  
  for (const pat of patterns) {
    const m = html.match(pat);
    if (m) {
      let url = m[1];
      // Normalize: use product/ path (not 100x), ensure w=600&q=80
      url = url.replace('/catalog/100x/', '/catalog/product/');
      return url;
    }
  }
  return null;
}

function extractEan(html) {
  const m = html.match(/EAN:\s*(\d{10,13})/);
  return m ? m[1] : null;
}

async function main() {
  const results = {};
  
  // Process in batches of 5 to be nice to the server
  for (let i = 0; i < PRODUCTS.length; i += 5) {
    const batch = PRODUCTS.slice(i, i + 5);
    const batchPromises = [];
    
    for (const prod of batch) {
      for (const url of prod.urls) {
        batchPromises.push(
          fetchPage(url).then(res => ({ ...res, productName: prod.name, brand: prod.brand }))
        );
      }
    }
    
    const batchResults = await Promise.all(batchPromises);
    
    for (const res of batchResults) {
      if (res.html) {
        const imgUrl = extractImageUrl(res.html);
        const ean = extractEan(res.html);
        if (imgUrl) {
          const key = res.productName;
          if (!results[key]) results[key] = {};
          results[key] = {
            brand: res.brand,
            imageUrl: imgUrl,
            ean,
            sourceUrl: res.url,
          };
          console.log(`✅ ${key}: ${imgUrl}`);
        } else {
          console.log(`⚠️  ${res.productName}: Page found but no image extracted (${res.url})`);
        }
      } else {
        if (!results[res.productName]) {
          console.log(`❌ ${res.productName}: ${res.status} (${res.url})`);
        }
      }
    }
    
    // Small delay between batches
    if (i + 5 < PRODUCTS.length) {
      await new Promise(r => setTimeout(r, 500));
    }
  }
  
  console.log('\n\n=== RESULTS ===');
  console.log(JSON.stringify(results, null, 2));
  
  fs.writeFileSync('image-results.json', JSON.stringify(results, null, 2));
  console.log('\nWritten to image-results.json');
}

main().catch(console.error);
