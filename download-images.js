/**
 * download-images.js
 * Downloads product images from Flaconi CDN for all 77 perfumes.
 * Run: node download-images.js
 *
 * Private use only — not for commercial distribution.
 */
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const IMG_DIR = path.join(__dirname, 'public', 'img', 'parfums');
if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });

/* ── MAPPING: filename → flaconi product page URL ──────────── */
const PRODUCTS = [
    // 1. BESTSELLER
    { file: 'dior-sauvage.jpg', page: '/parfum/dior/sauvage/dior-sauvage-eau-de-toilette.html' },
    { file: 'chanel-bleu-de-chanel.jpg', page: '/parfum/chanel/bleu-de-chanel/chanel-bleu-de-chanel-eau-de-parfum.html' },
    { file: 'creed-aventus.jpg', page: '/parfum/creed/aventus/creed-aventus-eau-de-parfum.html' },
    { file: 'mfk-baccarat-rouge-540.jpg', page: '/parfum/maison-francis-kurkdjian/baccarat-rouge-540/maison-francis-kurkdjian-baccarat-rouge-540-eau-de-parfum.html' },
    { file: 'lancome-la-vie-est-belle.jpg', page: '/parfum/lancome/la-vie-est-belle/lancome-la-vie-est-belle-eau-de-parfum.html' },
    { file: 'chanel-coco-mademoiselle.jpg', page: '/parfum/chanel/coco-mademoiselle/chanel-coco-mademoiselle-eau-de-parfum.html' },
    { file: 'armani-acqua-di-gio.jpg', page: '/parfum/giorgio-armani/acqua-di-gio/giorgio-armani-acqua-di-gio-eau-de-toilette.html' },
    { file: 'ysl-black-opium.jpg', page: '/parfum/yves-saint-laurent/black-opium/yves-saint-laurent-black-opium-eau-de-parfum.html' },

    // 2. SÜSSE DÜFTE
    { file: 'tom-ford-tobacco-vanille.jpg', page: '/parfum/tom-ford/tobacco-vanille/tom-ford-tobacco-vanille-eau-de-parfum.html' },
    { file: 'dior-hypnotic-poison.jpg', page: '/parfum/dior/hypnotic-poison/dior-hypnotic-poison-eau-de-toilette.html' },
    { file: 'armani-stronger-with-you.jpg', page: '/parfum/emporio-armani/stronger-with-you/emporio-armani-stronger-with-you-eau-de-toilette.html' },
    { file: 'jpg-le-male-le-parfum.jpg', page: '/parfum/jean-paul-gaultier/le-male/jean-paul-gaultier-le-male-le-parfum-eau-de-parfum.html' },
    { file: 'carolina-herrera-good-girl.jpg', page: '/parfum/carolina-herrera/good-girl/carolina-herrera-good-girl-eau-de-parfum.html' },
    { file: 'mugler-angel.jpg', page: '/parfum/mugler/angel/mugler-angel-eau-de-parfum.html' },
    { file: 'valentino-born-in-roma.jpg', page: '/parfum/valentino/born-in-roma/valentino-born-in-roma-uomo-eau-de-toilette.html' },
    { file: 'ariana-grande-cloud.jpg', page: '/parfum/ariana-grande/cloud/ariana-grande-cloud-eau-de-parfum.html' },

    // 3. ZITRISCH & FRESH
    { file: 'dg-light-blue.jpg', page: '/parfum/dolce-gabbana/light-blue/dolce-gabbana-light-blue-eau-de-toilette.html' },
    { file: 'ck-one.jpg', page: '/parfum/calvin-klein/one/calvin-klein-one-eau-de-toilette.html' },
    { file: 'tom-ford-neroli-portofino.jpg', page: '/parfum/tom-ford/neroli-portofino/tom-ford-neroli-portofino-eau-de-parfum.html' },
    { file: 'dior-eau-sauvage.jpg', page: '/parfum/dior/eau-sauvage/dior-eau-sauvage-eau-de-toilette.html' },
    { file: 'versace-bright-crystal.jpg', page: '/parfum/versace/bright-crystal/versace-bright-crystal-eau-de-toilette.html' },
    { file: 'issey-miyake-leau-dissey.jpg', page: '/parfum/issey-miyake/l-eau-d-issey/issey-miyake-l-eau-d-issey-eau-de-toilette.html' },
    { file: 'le-labo-bergamote-22.jpg', page: '/parfum/le-labo/bergamote-22/le-labo-bergamote-22-eau-de-parfum.html' },
    { file: 'clinique-happy.jpg', page: '/parfum/clinique/happy/clinique-happy-eau-de-parfum.html' },

    // 4. ORIENTALISCH
    { file: 'lv-ombre-nomade.jpg', page: null }, // Louis Vuitton not sold on Flaconi
    { file: 'tom-ford-oud-wood.jpg', page: '/parfum/tom-ford/oud-wood/tom-ford-oud-wood-eau-de-parfum.html' },
    { file: 'xerjoff-alexandria-ii.jpg', page: '/parfum/xerjoff/alexandria-ii/xerjoff-alexandria-ii-eau-de-parfum.html' },
    { file: 'mfk-grand-soir.jpg', page: '/parfum/maison-francis-kurkdjian/grand-soir/maison-francis-kurkdjian-grand-soir-eau-de-parfum.html' },
    { file: 'dior-ambre-nuit.jpg', page: '/parfum/dior/la-collection-privee/dior-ambre-nuit-eau-de-parfum.html' },
    { file: 'amouage-interlude-man.jpg', page: '/parfum/amouage/interlude/amouage-interlude-man-eau-de-parfum.html' },
    { file: 'nasomatto-black-afgano.jpg', page: '/parfum/nasomatto/black-afgano/nasomatto-black-afgano-parfum.html' },
    { file: 'mfk-oud-satin-mood.jpg', page: '/parfum/maison-francis-kurkdjian/oud-satin-mood/maison-francis-kurkdjian-oud-satin-mood-eau-de-parfum.html' },

    // 5. HOLZIG & MASKULIN
    { file: 'pdm-layton.jpg', page: '/parfum/parfums-de-marly/layton/parfums-de-marly-layton-eau-de-parfum.html' },
    { file: 'versace-dylan-blue.jpg', page: '/parfum/versace/dylan-blue/versace-dylan-blue-pour-homme-eau-de-toilette.html' },
    { file: 'hermes-terre-dhermes.jpg', page: '/parfum/hermes/terre-d-hermes/hermes-terre-d-hermes-eau-de-toilette.html' },
    { file: 'dior-homme-intense.jpg', page: '/parfum/dior/homme/dior-homme-intense-eau-de-parfum.html' },
    { file: 'hugo-boss-bottled.jpg', page: '/parfum/hugo-boss/boss-bottled/hugo-boss-boss-bottled-eau-de-toilette.html' },
    { file: 'montblanc-explorer.jpg', page: '/parfum/montblanc/explorer/montblanc-explorer-eau-de-parfum.html' },
    { file: 'lalique-encre-noire.jpg', page: '/parfum/lalique/encre-noire/lalique-encre-noire-eau-de-toilette.html' },
    { file: 'givenchy-gentleman.jpg', page: '/parfum/givenchy/gentleman/givenchy-gentleman-eau-de-parfum.html' },

    // 6. BLUMIG & FEMININ
    { file: 'guerlain-mon-guerlain.jpg', page: '/parfum/guerlain/mon-guerlain/guerlain-mon-guerlain-eau-de-parfum.html' },
    { file: 'dior-miss-dior.jpg', page: '/parfum/dior/miss-dior/dior-miss-dior-eau-de-parfum.html' },
    { file: 'chanel-chance-eau-tendre.jpg', page: '/parfum/chanel/chance-eau-tendre/chanel-chance-eau-tendre-eau-de-parfum.html' },
    { file: 'viktor-rolf-flowerbomb.jpg', page: '/parfum/viktor-rolf/flowerbomb/viktor-rolf-flowerbomb-eau-de-parfum.html' },
    { file: 'armani-si.jpg', page: '/parfum/giorgio-armani/si/giorgio-armani-si-eau-de-parfum.html' },
    { file: 'dior-jadore.jpg', page: '/parfum/dior/j-adore/dior-j-adore-eau-de-parfum.html' },
    { file: 'chloe-edp.jpg', page: '/parfum/chloe/chloe/chloe-chloe-eau-de-parfum.html' },
    { file: 'marc-jacobs-daisy.jpg', page: '/parfum/marc-jacobs/daisy/marc-jacobs-daisy-eau-de-toilette.html' },

    // 7. AQUATISCH
    { file: 'armani-acqua-di-gio-profondo.jpg', page: '/parfum/giorgio-armani/acqua-di-gio/giorgio-armani-acqua-di-gio-profondo-eau-de-parfum.html' },
    { file: 'davidoff-cool-water.jpg', page: '/parfum/davidoff/cool-water/davidoff-cool-water-eau-de-toilette.html' },
    { file: 'versace-eros.jpg', page: '/parfum/versace/eros/versace-eros-eau-de-toilette.html' },
    { file: 'azzaro-chrome.jpg', page: '/parfum/azzaro/chrome/azzaro-chrome-eau-de-toilette.html' },
    { file: 'paco-rabanne-invictus.jpg', page: '/parfum/paco-rabanne/invictus/paco-rabanne-invictus-eau-de-toilette.html' },
    { file: 'nautica-voyage.jpg', page: '/parfum/nautica/voyage/nautica-voyage-eau-de-toilette.html' },
    { file: 'ysl-lhomme-leau.jpg', page: '/parfum/yves-saint-laurent/l-homme/yves-saint-laurent-l-homme-l-eau-eau-de-toilette.html' },

    // 8. WÜRZIG & WARM
    { file: 'viktor-rolf-spicebomb.jpg', page: '/parfum/viktor-rolf/spicebomb/viktor-rolf-spicebomb-eau-de-toilette.html' },
    { file: 'xerjoff-naxos.jpg', page: '/parfum/xerjoff/naxos/xerjoff-naxos-eau-de-parfum.html' },
    { file: 'dg-the-one.jpg', page: '/parfum/dolce-gabbana/the-one/dolce-gabbana-the-one-for-men-eau-de-toilette.html' },
    { file: 'margiela-by-the-fireplace.jpg', page: '/parfum/maison-margiela/by-the-fireplace/maison-margiela-by-the-fireplace-eau-de-toilette.html' },
    { file: 'azzaro-wanted-by-night.jpg', page: '/parfum/azzaro/wanted/azzaro-wanted-by-night-eau-de-parfum.html' },
    { file: 'paco-rabanne-1-million.jpg', page: '/parfum/paco-rabanne/1-million/paco-rabanne-1-million-eau-de-toilette.html' },
    { file: 'valentino-uomo.jpg', page: '/parfum/valentino/uomo/valentino-uomo-eau-de-toilette.html' },

    // 9. GOURMAND
    { file: 'tom-ford-lost-cherry.jpg', page: '/parfum/tom-ford/lost-cherry/tom-ford-lost-cherry-eau-de-parfum.html' },
    { file: 'tom-ford-bitter-peach.jpg', page: '/parfum/tom-ford/bitter-peach/tom-ford-bitter-peach-eau-de-parfum.html' },
    { file: 'margiela-jazz-club.jpg', page: '/parfum/maison-margiela/jazz-club/maison-margiela-jazz-club-eau-de-toilette.html' },
    { file: 'jpg-scandal.jpg', page: '/parfum/jean-paul-gaultier/scandal/jean-paul-gaultier-scandal-eau-de-parfum.html' },
    { file: 'viktor-rolf-bonbon.jpg', page: '/parfum/viktor-rolf/bonbon/viktor-rolf-bonbon-eau-de-parfum.html' },
    { file: 'kilian-love-dont-be-shy.jpg', page: '/parfum/kilian/love-dont-be-shy/kilian-love-dont-be-shy-eau-de-parfum.html' },
    { file: 'paco-rabanne-olympea.jpg', page: '/parfum/paco-rabanne/olympea/paco-rabanne-olympea-eau-de-parfum.html' },

    // 10. NICHE & EXKLUSIV
    { file: 'le-labo-santal-33.jpg', page: '/parfum/le-labo/santal-33/le-labo-santal-33-eau-de-parfum.html' },
    { file: 'le-labo-another-13.jpg', page: '/parfum/le-labo/another-13/le-labo-another-13-eau-de-parfum.html' },
    { file: 'initio-rehab.jpg', page: '/parfum/initio/rehab/initio-rehab-eau-de-parfum.html' },
    { file: 'nishane-hacivat.jpg', page: '/parfum/nishane/hacivat/nishane-hacivat-parfum.html' },
    { file: 'nishane-ani.jpg', page: '/parfum/nishane/ani/nishane-ani-parfum.html' },
    { file: 'escentric-molecules-molecule-01.jpg', page: '/parfum/escentric-molecules/molecule-01/escentric-molecules-molecule-01-eau-de-toilette.html' },
    { file: 'amouage-reflection-man.jpg', page: '/parfum/amouage/reflection/amouage-reflection-man-eau-de-parfum.html' },
    { file: 'pdm-pegasus.jpg', page: '/parfum/parfums-de-marly/pegasus/parfums-de-marly-pegasus-eau-de-parfum.html' },
];

/* ── HELPERS ───────────────────────────────────────────────── */
function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        const proto = url.startsWith('https') ? https : http;
        proto.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' } }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return fetchUrl(res.headers.location).then(resolve, reject);
            }
            if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', reject);
        }).on('error', reject);
    });
}

function extractImageUrl(html) {
    // Look for the main product image on flaconi CDN
    const patterns = [
        /https:\/\/cdn\.flaconi\.net\/media\/catalog\/product\/[^"'\s]+\.(jpe?g|png)/gi,
    ];
    for (const p of patterns) {
        const matches = html.match(p);
        if (matches && matches.length > 0) {
            // Find the largest (w=600) or first product image
            const best = matches.find(m => m.includes('w=600')) || matches[0];
            // Ensure we get a good quality version
            let url = best.replace(/w=\d+/, 'w=800').replace(/q=\d+/, 'q=90');
            if (!url.includes('w=')) url += '?w=800&q=90';
            return url;
        }
    }
    return null;
}

async function downloadImage(url, filepath) {
    const data = await fetchUrl(url);
    fs.writeFileSync(filepath, data);
}

function delay(ms) {
    return new Promise(r => setTimeout(r, ms));
}

/* ── MAIN ──────────────────────────────────────────────────── */
async function main() {
    let ok = 0, fail = 0, skip = 0;
    console.log(`\n📦 Downloading images for ${PRODUCTS.length} perfumes...\n`);

    for (let i = 0; i < PRODUCTS.length; i++) {
        const p = PRODUCTS[i];
        const filepath = path.join(IMG_DIR, p.file);

        // Skip if already downloaded
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 1000) {
            console.log(`  ✓ [${i+1}/${PRODUCTS.length}] ${p.file} (already exists)`);
            skip++;
            continue;
        }

        if (!p.page) {
            console.log(`  ⊘ [${i+1}/${PRODUCTS.length}] ${p.file} (no source)`);
            fail++;
            continue;
        }

        try {
            const pageUrl = `https://www.flaconi.de${p.page}`;
            console.log(`  ⬇ [${i+1}/${PRODUCTS.length}] ${p.file}...`);
            const html = (await fetchUrl(pageUrl)).toString('utf-8');
            const imgUrl = extractImageUrl(html);

            if (!imgUrl) {
                console.log(`    ✗ No image found on page`);
                fail++;
            } else {
                await downloadImage(imgUrl, filepath);
                const size = (fs.statSync(filepath).size / 1024).toFixed(0);
                console.log(`    ✓ ${size} KB`);
                ok++;
            }
        } catch (err) {
            console.log(`    ✗ ${err.message}`);
            fail++;
        }

        // Rate limit: 500ms between requests
        await delay(500);
    }

    console.log(`\n✅ Done: ${ok} downloaded, ${skip} skipped, ${fail} failed\n`);
}

main().catch(e => { console.error(e); process.exit(1); });
