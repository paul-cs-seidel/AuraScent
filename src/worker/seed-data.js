// Seed-Daten für AuraScent (D1-Migration) — 1:1 aus src/seed.js übernommen.
// Quelle: real seed.js einmalig gegen eine SQLite-Instanz ausgeführt, Ergebnis-Zeilen exportiert.
// Wird von scripts/generate-seed-sql.mjs in migrations/0002_seed.sql übersetzt.

export const kategorien = [
    {
        "id": 1,
        "name": "Bestseller",
        "slug": "bestseller",
        "highlight_titel": "Die Ikonen der Parfümerie.",
        "highlight_text": "Die meistverkauften und beliebtesten Düfte aller Zeiten.",
        "highlight_farbe": "#F5F0E8"
    },
    {
        "id": 2,
        "name": "Süße Düfte",
        "slug": "suesse-duefte",
        "highlight_titel": "Süß. Verführerisch. Unvergesslich.",
        "highlight_text": "Warme Gourmand-Noten – Vanille, Karamell und süße Versuchung.",
        "highlight_farbe": "#F5E8E0"
    },
    {
        "id": 3,
        "name": "Zitrisch & Fresh",
        "slug": "zitrisch-fresh",
        "highlight_titel": "Frische. Pur.",
        "highlight_text": "Zitrus, Ozon und aquatische Akkorde für sommerliche Leichtigkeit.",
        "highlight_farbe": "#E8F0F5"
    },
    {
        "id": 4,
        "name": "Orientalisch",
        "slug": "orientalisch",
        "highlight_titel": "Mystik des Orients.",
        "highlight_text": "Oud, Amber, Weihrauch und Gewürze – tiefe, opulente Kompositionen.",
        "highlight_farbe": "#E8DCD0"
    },
    {
        "id": 5,
        "name": "Holzig & Maskulin",
        "slug": "holzig-maskulin",
        "highlight_titel": "Holz. Leder. Charakter.",
        "highlight_text": "Zedernholz, Vetiver und Sandelholz – maskuline Eleganz.",
        "highlight_farbe": "#E0D8CC"
    },
    {
        "id": 6,
        "name": "Blumig & Feminin",
        "slug": "blumig-feminin",
        "highlight_titel": "Blütenträume.",
        "highlight_text": "Rose, Jasmin, Iris und Maiglöckchen – floraler Luxus.",
        "highlight_farbe": "#F5E0E8"
    },
    {
        "id": 7,
        "name": "Aquatisch",
        "slug": "aquatisch",
        "highlight_titel": "Ozean. Brise. Freiheit.",
        "highlight_text": "Marine Akkorde und salzige Noten – wie Wind am Meer.",
        "highlight_farbe": "#D8E8F5"
    },
    {
        "id": 8,
        "name": "Würzig & Warm",
        "slug": "wuerzig-warm",
        "highlight_titel": "Gewürze. Wärme. Intensität.",
        "highlight_text": "Zimt, Pfeffer und Kardamom – für kühle Abende gemacht.",
        "highlight_farbe": "#E8D8CC"
    },
    {
        "id": 9,
        "name": "Gourmand",
        "slug": "gourmand",
        "highlight_titel": "Zum Anbeißen.",
        "highlight_text": "Kaffee, Schokolade, Karamell und Vanille – verführerisch lecker.",
        "highlight_farbe": "#F0E0D0"
    },
    {
        "id": 10,
        "name": "Niche & Exklusiv",
        "slug": "niche-exklusiv",
        "highlight_titel": "Exklusivität. Handwerkskunst.",
        "highlight_text": "Nischenparfüms der feinsten Häuser – für Kenner und Liebhaber.",
        "highlight_farbe": "#E8E0F0"
    }
];

export const artikel = [
    {
        "id": 1,
        "kategorie_id": 1,
        "name": "Sauvage",
        "marke": "Dior",
        "duftfamilie": "Aromatisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 2,
        "kategorie_id": 1,
        "name": "Bleu de Chanel",
        "marke": "Chanel",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 3,
        "kategorie_id": 1,
        "name": "Aventus",
        "marke": "Creed",
        "duftfamilie": "Fruchtig Chypre",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 4,
        "kategorie_id": 1,
        "name": "Baccarat Rouge 540",
        "marke": "Maison Francis Kurkdjian",
        "duftfamilie": "Amber Blumig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 5,
        "kategorie_id": 1,
        "name": "La Vie Est Belle",
        "marke": "Lancôme",
        "duftfamilie": "Gourmand Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 6,
        "kategorie_id": 1,
        "name": "Coco Mademoiselle",
        "marke": "Chanel",
        "duftfamilie": "Orientalisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 7,
        "kategorie_id": 1,
        "name": "Acqua di Giò",
        "marke": "Giorgio Armani",
        "duftfamilie": "Aquatisch Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 8,
        "kategorie_id": 1,
        "name": "Black Opium",
        "marke": "Yves Saint Laurent",
        "duftfamilie": "Gourmand Orientalisch",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 9,
        "kategorie_id": 1,
        "name": "The One For Men",
        "marke": "Dolce & Gabbana",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 10,
        "kategorie_id": 2,
        "name": "Tobacco Vanille",
        "marke": "Tom Ford",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 11,
        "kategorie_id": 2,
        "name": "Hypnotic Poison",
        "marke": "Dior",
        "duftfamilie": "Orientalisch Vanille",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 12,
        "kategorie_id": 2,
        "name": "Stronger With You",
        "marke": "Emporio Armani",
        "duftfamilie": "Aromatisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 13,
        "kategorie_id": 2,
        "name": "Le Male Le Parfum",
        "marke": "Jean Paul Gaultier",
        "duftfamilie": "Orientalisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 14,
        "kategorie_id": 2,
        "name": "Good Girl",
        "marke": "Carolina Herrera",
        "duftfamilie": "Orientalisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 15,
        "kategorie_id": 2,
        "name": "Angel",
        "marke": "Mugler",
        "duftfamilie": "Gourmand Orientalisch",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 16,
        "kategorie_id": 2,
        "name": "Born in Roma",
        "marke": "Valentino",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 17,
        "kategorie_id": 2,
        "name": "Cloud",
        "marke": "Ariana Grande",
        "duftfamilie": "Fruchtig Gourmand",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 18,
        "kategorie_id": 3,
        "name": "Light Blue",
        "marke": "Dolce & Gabbana",
        "duftfamilie": "Zitrisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 19,
        "kategorie_id": 3,
        "name": "CK One",
        "marke": "Calvin Klein",
        "duftfamilie": "Zitrisch Aromatisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 20,
        "kategorie_id": 3,
        "name": "Neroli Portofino",
        "marke": "Tom Ford",
        "duftfamilie": "Zitrisch Aromatisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 21,
        "kategorie_id": 3,
        "name": "Eau Sauvage",
        "marke": "Dior",
        "duftfamilie": "Zitrisch Chypre",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 22,
        "kategorie_id": 3,
        "name": "Bright Crystal",
        "marke": "Versace",
        "duftfamilie": "Blumig Fruchtig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 23,
        "kategorie_id": 3,
        "name": "L'Eau d'Issey",
        "marke": "Issey Miyake",
        "duftfamilie": "Aquatisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 24,
        "kategorie_id": 3,
        "name": "Bergamote 22",
        "marke": "Le Labo",
        "duftfamilie": "Zitrisch Aromatisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 25,
        "kategorie_id": 3,
        "name": "Happy",
        "marke": "Clinique",
        "duftfamilie": "Zitrisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 26,
        "kategorie_id": 4,
        "name": "Ombré Nomade",
        "marke": "Louis Vuitton",
        "duftfamilie": "Oud Holzig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 27,
        "kategorie_id": 4,
        "name": "Oud Wood",
        "marke": "Tom Ford",
        "duftfamilie": "Oud Holzig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 28,
        "kategorie_id": 4,
        "name": "Alexandria II",
        "marke": "Xerjoff",
        "duftfamilie": "Amber Orientalisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 29,
        "kategorie_id": 4,
        "name": "Grand Soir",
        "marke": "Maison Francis Kurkdjian",
        "duftfamilie": "Amber Orientalisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 30,
        "kategorie_id": 4,
        "name": "Ambre Nuit",
        "marke": "Dior",
        "duftfamilie": "Amber Blumig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 31,
        "kategorie_id": 4,
        "name": "Interlude Man",
        "marke": "Amouage",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 32,
        "kategorie_id": 4,
        "name": "Black Afgano",
        "marke": "Nasomatto",
        "duftfamilie": "Oud Harzig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 33,
        "kategorie_id": 4,
        "name": "Oud Satin Mood",
        "marke": "Maison Francis Kurkdjian",
        "duftfamilie": "Oud Orientalisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 34,
        "kategorie_id": 5,
        "name": "Layton",
        "marke": "Parfums de Marly",
        "duftfamilie": "Holzig Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 35,
        "kategorie_id": 5,
        "name": "Dylan Blue",
        "marke": "Versace",
        "duftfamilie": "Aromatisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 36,
        "kategorie_id": 5,
        "name": "Terre d'Hermès",
        "marke": "Hermès",
        "duftfamilie": "Holzig Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 37,
        "kategorie_id": 5,
        "name": "Dior Homme Intense",
        "marke": "Dior",
        "duftfamilie": "Holzig Blumig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 38,
        "kategorie_id": 5,
        "name": "Boss Bottled",
        "marke": "Hugo Boss",
        "duftfamilie": "Holzig Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 39,
        "kategorie_id": 5,
        "name": "Explorer",
        "marke": "Montblanc",
        "duftfamilie": "Aromatisch Holzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 40,
        "kategorie_id": 5,
        "name": "Encre Noire",
        "marke": "Lalique",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 41,
        "kategorie_id": 5,
        "name": "Gentleman",
        "marke": "Givenchy",
        "duftfamilie": "Holzig Blumig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 42,
        "kategorie_id": 5,
        "name": "Hero",
        "marke": "Burberry",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 43,
        "kategorie_id": 6,
        "name": "Mon Guerlain",
        "marke": "Guerlain",
        "duftfamilie": "Orientalisch Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 44,
        "kategorie_id": 6,
        "name": "Miss Dior",
        "marke": "Dior",
        "duftfamilie": "Blumig Chypre",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 45,
        "kategorie_id": 6,
        "name": "Chance Eau Tendre",
        "marke": "Chanel",
        "duftfamilie": "Blumig Fruchtig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 46,
        "kategorie_id": 6,
        "name": "Flowerbomb",
        "marke": "Viktor & Rolf",
        "duftfamilie": "Blumig Orientalisch",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 47,
        "kategorie_id": 6,
        "name": "Sì",
        "marke": "Giorgio Armani",
        "duftfamilie": "Chypre Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 48,
        "kategorie_id": 6,
        "name": "J'adore",
        "marke": "Dior",
        "duftfamilie": "Blumig Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 49,
        "kategorie_id": 6,
        "name": "Chloé Eau de Parfum",
        "marke": "Chloé",
        "duftfamilie": "Blumig Pudrig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 50,
        "kategorie_id": 6,
        "name": "Daisy",
        "marke": "Marc Jacobs",
        "duftfamilie": "Blumig Fruchtig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 51,
        "kategorie_id": 6,
        "name": "Paradoxe Le Parfum",
        "marke": "Prada",
        "duftfamilie": "Amber Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 52,
        "kategorie_id": 7,
        "name": "Acqua di Giò Profondo",
        "marke": "Giorgio Armani",
        "duftfamilie": "Aquatisch Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 53,
        "kategorie_id": 7,
        "name": "Cool Water",
        "marke": "Davidoff",
        "duftfamilie": "Aquatisch Aromatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 54,
        "kategorie_id": 7,
        "name": "Eros",
        "marke": "Versace",
        "duftfamilie": "Aromatisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 55,
        "kategorie_id": 7,
        "name": "Chrome",
        "marke": "Azzaro",
        "duftfamilie": "Zitrisch Aquatisch",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 56,
        "kategorie_id": 7,
        "name": "Invictus",
        "marke": "Paco Rabanne",
        "duftfamilie": "Aquatisch Holzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 57,
        "kategorie_id": 7,
        "name": "Nautica Voyage",
        "marke": "Nautica",
        "duftfamilie": "Aquatisch Grün",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 58,
        "kategorie_id": 7,
        "name": "L'Homme L'Eau",
        "marke": "Yves Saint Laurent",
        "duftfamilie": "Aquatisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 59,
        "kategorie_id": 8,
        "name": "Spicebomb",
        "marke": "Viktor & Rolf",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 60,
        "kategorie_id": 8,
        "name": "Naxos",
        "marke": "Xerjoff",
        "duftfamilie": "Aromatisch Fougère",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 61,
        "kategorie_id": 8,
        "name": "The One",
        "marke": "Dolce & Gabbana",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 62,
        "kategorie_id": 8,
        "name": "By the Fireplace",
        "marke": "Maison Margiela",
        "duftfamilie": "Holzig Würzig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 63,
        "kategorie_id": 8,
        "name": "Wanted by Night",
        "marke": "Azzaro",
        "duftfamilie": "Orientalisch Würzig",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 64,
        "kategorie_id": 8,
        "name": "1 Million",
        "marke": "Paco Rabanne",
        "duftfamilie": "Würzig Leder",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 65,
        "kategorie_id": 8,
        "name": "Uomo",
        "marke": "Valentino",
        "duftfamilie": "Orientalisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 66,
        "kategorie_id": 9,
        "name": "Lost Cherry",
        "marke": "Tom Ford",
        "duftfamilie": "Gourmand Fruchtig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 67,
        "kategorie_id": 9,
        "name": "Bitter Peach",
        "marke": "Tom Ford",
        "duftfamilie": "Gourmand Fruchtig",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 68,
        "kategorie_id": 9,
        "name": "Jazz Club",
        "marke": "Maison Margiela",
        "duftfamilie": "Orientalisch Fougère",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 69,
        "kategorie_id": 9,
        "name": "Scandal",
        "marke": "Jean Paul Gaultier",
        "duftfamilie": "Gourmand Orientalisch",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 70,
        "kategorie_id": 9,
        "name": "Bonbon",
        "marke": "Viktor & Rolf",
        "duftfamilie": "Gourmand Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 71,
        "kategorie_id": 9,
        "name": "Love, Don't Be Shy",
        "marke": "Kilian",
        "duftfamilie": "Gourmand Blumig",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 72,
        "kategorie_id": 9,
        "name": "Olympéa",
        "marke": "Paco Rabanne",
        "duftfamilie": "Gourmand Orientalisch",
        "geschlecht": "Damen",
        "sort_order": 0
    },
    {
        "id": 73,
        "kategorie_id": 10,
        "name": "Santal 33",
        "marke": "Le Labo",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 74,
        "kategorie_id": 10,
        "name": "Another 13",
        "marke": "Le Labo",
        "duftfamilie": "Holzig Moschus",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 75,
        "kategorie_id": 10,
        "name": "Rehab",
        "marke": "Initio",
        "duftfamilie": "Holzig Aromatisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 76,
        "kategorie_id": 10,
        "name": "Hacivat",
        "marke": "Nishane",
        "duftfamilie": "Fruchtig Chypre",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 77,
        "kategorie_id": 10,
        "name": "Ani",
        "marke": "Nishane",
        "duftfamilie": "Orientalisch Gourmand",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 78,
        "kategorie_id": 10,
        "name": "Molecule 01",
        "marke": "Escentric Molecules",
        "duftfamilie": "Holzig Synthetisch",
        "geschlecht": "Unisex",
        "sort_order": 0
    },
    {
        "id": 79,
        "kategorie_id": 10,
        "name": "Reflection Man",
        "marke": "Amouage",
        "duftfamilie": "Blumig Grün",
        "geschlecht": "Herren",
        "sort_order": 0
    },
    {
        "id": 80,
        "kategorie_id": 10,
        "name": "Pegasus",
        "marke": "Parfums de Marly",
        "duftfamilie": "Orientalisch Vanille",
        "geschlecht": "Herren",
        "sort_order": 0
    }
];

export const artikelKonzentrationen = [
    {
        "id": 1,
        "artikel_id": 1,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Frisch, würzig und magnetisch – der Duft der Wildnis.",
        "kopfnoten": "Bergamotte, Pfeffer",
        "herznoten": "Sichuan-Pfeffer, Lavendel, Pink Pepper, Vetiver, Patchouli, Geranie, Elemi",
        "basisnoten": "Ambroxan, Zedernholz, Labdanum",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901520195-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 2,
        "artikel_id": 1,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Intensiv und sinnlich – die konzentrierte Seite der Wildnis.",
        "kopfnoten": "Bergamotte",
        "herznoten": "Sichuan-Pfeffer, Lavendel, Sternanis, Muskatnuss",
        "basisnoten": "Ambroxan, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901608053-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 3,
        "artikel_id": 1,
        "konzentration": "Parfum",
        "beschreibung": "Orientalisch und reichhaltig – Mondlicht über der Wildnis.",
        "kopfnoten": "Bergamotte, Mandarine, Elemi",
        "herznoten": "Sandelholz",
        "basisnoten": "Weihrauch, Tonkabohne, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901608060-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 4,
        "artikel_id": 1,
        "konzentration": "Elixir",
        "beschreibung": "Ultra-konzentriert und würzig – die stärkste Sauvage-Interpretation.",
        "kopfnoten": "Muskatnuss, Zimt, Kardamom, Grapefruit",
        "herznoten": "Lavendel",
        "basisnoten": "Lakritz, Sandelholz, Amber, Patchouli, Vetiver",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901567572-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 5,
        "artikel_id": 2,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Elegant, holzig und tiefgründig – für den Mann mit Haltung.",
        "kopfnoten": "Grapefruit, Zitrone, Minze, Pink Pepper",
        "herznoten": "Ingwer, Muskatnuss, Jasmin, Iso E Super",
        "basisnoten": "Weihrauch, Zedernholz, Vetiver, Sandelholz, Patchouli, Labdanum",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891074505-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 6,
        "artikel_id": 2,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Sinnlich und tief – die orientalisch-ambrierte Evolution.",
        "kopfnoten": "Grapefruit, Zitrone, Minze, Bergamotte, Pink Pepper",
        "herznoten": "Ingwer, Muskatnuss, Jasmin, Melone",
        "basisnoten": "Weihrauch, Amber, Zedernholz, Sandelholz, Patchouli, Labdanum",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891073508-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 7,
        "artikel_id": 2,
        "konzentration": "Parfum",
        "beschreibung": "Die intensivste Interpretation – kraftvoll, holzig und raffiniert.",
        "kopfnoten": "Zitronenzeste, Bergamotte, Minze, Artemisia",
        "herznoten": "Lavendel, Ananas, Geranie, Grüne Noten",
        "basisnoten": "Sandelholz, Zedernholz, Amberholz, Iso E Super, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891071801_c.jpg?w=600&q=80"
    },
    {
        "id": 8,
        "artikel_id": 3,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Der Duft des Erfolgs – fruchtig, rauchig, königlich.",
        "kopfnoten": "Ananas, Bergamotte, Schwarze Johannisbeere, Apfel",
        "herznoten": "Birke, Jasmin, Patchouli",
        "basisnoten": "Moschus, Eichenmoos, Ambergris, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/5/3508440000651_c.jpeg?w=600&q=80"
    },
    {
        "id": 9,
        "artikel_id": 4,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Sinnlich, ätherisch und unverwechselbar.",
        "kopfnoten": "Safran, Jasmin",
        "herznoten": "Amberholz, Zedernholz",
        "basisnoten": "Amber, Moschus, Fir Resin",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 10,
        "artikel_id": 4,
        "konzentration": "Extrait de Parfum",
        "beschreibung": "Sinnlich, ätherisch und unverwechselbar.",
        "kopfnoten": "Safran, Jasmin",
        "herznoten": "Amberholz, Zedernholz",
        "basisnoten": "Amber, Moschus, Fir Resin",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 11,
        "artikel_id": 5,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Das Leben ist schön – ein Iris-Gourmand-Klassiker.",
        "kopfnoten": "Schwarze Johannisbeere, Birne",
        "herznoten": "Iris, Jasmin, Orangenblüte",
        "basisnoten": "Patchouli, Vanille, Praline, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg?w=600&q=80"
    },
    {
        "id": 12,
        "artikel_id": 5,
        "konzentration": "Parfum",
        "beschreibung": "Das Leben ist schön – ein Iris-Gourmand-Klassiker.",
        "kopfnoten": "Schwarze Johannisbeere, Birne",
        "herznoten": "Iris, Jasmin, Orangenblüte",
        "basisnoten": "Patchouli, Vanille, Praline, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg?w=600&q=80"
    },
    {
        "id": 13,
        "artikel_id": 6,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Modern, feminin und selbstbewusst.",
        "kopfnoten": "Orange, Bergamotte, Grapefruit",
        "herznoten": "Rose, Jasmin, Litschi",
        "basisnoten": "Patchouli, Vetiver, Vanille, Weißer Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891164602_c.jpg?w=600&q=80"
    },
    {
        "id": 14,
        "artikel_id": 6,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Modern, feminin und selbstbewusst.",
        "kopfnoten": "Orange, Bergamotte, Grapefruit",
        "herznoten": "Rose, Jasmin, Litschi",
        "basisnoten": "Patchouli, Vetiver, Vanille, Weißer Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891165203-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 15,
        "artikel_id": 7,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Mittelmeer in einem Flakon – frisch und zeitlos.",
        "kopfnoten": "Limette, Zitrone, Bergamotte, Jasmin",
        "herznoten": "Koriander, Rosmarin, Jasmin, Pfirsich",
        "basisnoten": "Zedernholz, Patchouli, Moschus, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3360372058878_c.jpg?w=600&q=80"
    },
    {
        "id": 16,
        "artikel_id": 7,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Mittelmeer in einem Flakon – frisch und zeitlos.",
        "kopfnoten": "Limette, Zitrone, Bergamotte, Jasmin",
        "herznoten": "Koriander, Rosmarin, Jasmin, Pfirsich",
        "basisnoten": "Zedernholz, Patchouli, Moschus, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273953771.jpg?w=600&q=80"
    },
    {
        "id": 17,
        "artikel_id": 8,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Der süchtig machende Kaffeeduft – dunkel und verführerisch.",
        "kopfnoten": "Pink Pepper, Birne, Orange",
        "herznoten": "Kaffee, Jasmin, Bittermandelöl",
        "basisnoten": "Vanille, Patchouli, Zedernholz, Kaschmir",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3365440787858-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 18,
        "artikel_id": 8,
        "konzentration": "Parfum",
        "beschreibung": "Der süchtig machende Kaffeeduft – dunkel und verführerisch.",
        "kopfnoten": "Pink Pepper, Birne, Orange",
        "herznoten": "Kaffee, Jasmin, Bittermandelöl",
        "basisnoten": "Vanille, Patchouli, Zedernholz, Kaschmir",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273921725.jpg?w=600&q=80"
    },
    {
        "id": 19,
        "artikel_id": 9,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Ein Herrenparfum, das Möglichkeiten aufzeigt und inspiriert.",
        "kopfnoten": "Basilikum, Tarocco Orange, Bergamotte",
        "herznoten": "französischer Muskatellersalbei, Orangenblüten, französischer Lavendel",
        "basisnoten": "australisches Sandelholz, Amber, Zedernholz",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/8/0/8057971180561.jpg?r=1SmKiR&w=600&q=80"
    },
    {
        "id": 20,
        "artikel_id": 10,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Opulenter Tabak in einem Mantel aus Vanille und Gewürzen.",
        "kopfnoten": "Tabak, Gewürze",
        "herznoten": "Vanille, Tonkabohne, Kakao",
        "basisnoten": "Trockenfrüchte, Holzige Noten",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/8/888066080705-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 21,
        "artikel_id": 11,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Betörend, mysteriös und unwiderstehlich süß.",
        "kopfnoten": "Bittermandelöl, Jacaranda",
        "herznoten": "Tuberose, Jasmin, Rose, Maiglöckchen",
        "basisnoten": "Vanille, Moschus, Sandelholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348900378551-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 22,
        "artikel_id": 12,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Warm, süß und untrennbar – ein moderner Duft der Nähe.",
        "kopfnoten": "Cardamom, Pink Pepper, Veilchenblätter",
        "herznoten": "Salbei, Zimt",
        "basisnoten": "Vanille, Kastanie, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg?w=600&q=80"
    },
    {
        "id": 23,
        "artikel_id": 12,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Warm, süß und untrennbar – ein moderner Duft der Nähe.",
        "kopfnoten": "Cardamom, Pink Pepper, Veilchenblätter",
        "herznoten": "Salbei, Zimt",
        "basisnoten": "Vanille, Kastanie, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg?w=600&q=80"
    },
    {
        "id": 24,
        "artikel_id": 12,
        "konzentration": "Parfum",
        "beschreibung": "Warm, süß und untrennbar – ein moderner Duft der Nähe.",
        "kopfnoten": "Cardamom, Pink Pepper, Veilchenblätter",
        "herznoten": "Salbei, Zimt",
        "basisnoten": "Vanille, Kastanie, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg?w=600&q=80"
    },
    {
        "id": 25,
        "artikel_id": 13,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Der klassische Le Male – noch intensiver und sinnlicher.",
        "kopfnoten": "Cardamom, Iris, Lavendel",
        "herznoten": "Vanille, Lavendel",
        "basisnoten": "Tonkabohne, Sandelholz, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/4/8435415032278-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 26,
        "artikel_id": 14,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Dual und faszinierend – ein Duft wie ein High Heel.",
        "kopfnoten": "Mandel, Kaffee, Bergamotte",
        "herznoten": "Tuberose, Jasmin, Rose",
        "basisnoten": "Kakao, Tonkabohne, Sandelholz",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/8/4/8411061041673_c.jpg?w=600&q=80"
    },
    {
        "id": 27,
        "artikel_id": 15,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Die Ikone der Gourmand-Düfte – Schokolade trifft Sterne.",
        "kopfnoten": "Bergamotte, Kokosnuss, Mandel",
        "herznoten": "Honig, Schokolade, Karamell",
        "basisnoten": "Vanille, Patchouli, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/4/3439600056525-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 28,
        "artikel_id": 15,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Die Ikone der Gourmand-Düfte – Schokolade trifft Sterne.",
        "kopfnoten": "Bergamotte, Kokosnuss, Mandel",
        "herznoten": "Honig, Schokolade, Karamell",
        "basisnoten": "Vanille, Patchouli, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/4/3439600056525-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 29,
        "artikel_id": 16,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Modern, süß und urban – italienische Eleganz.",
        "kopfnoten": "Salbei, Grüner Tee, Minze",
        "herznoten": "Jasmin, Lavendel",
        "basisnoten": "Cashmeran, Zedernholz, Vetiver",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272761421.jpg?w=600&q=80"
    },
    {
        "id": 30,
        "artikel_id": 16,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Modern, süß und urban – italienische Eleganz.",
        "kopfnoten": "Salbei, Grüner Tee, Minze",
        "herznoten": "Jasmin, Lavendel",
        "basisnoten": "Cashmeran, Zedernholz, Vetiver",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273261357_c.jpg?w=600&q=80"
    },
    {
        "id": 31,
        "artikel_id": 17,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Leicht, verspielt und süß – wie auf Wolken.",
        "kopfnoten": "Lavendel, Birne, Bergamotte",
        "herznoten": "Kokos, Praline, Vanilleorchidee",
        "basisnoten": "Moschus, Kaschmir, Holz",
        "bild_url": "https://cdn.notinoimg.com/detail_main_mq/ariana-grande/812256023296_01-o/cloud___210203.jpg"
    },
    {
        "id": 32,
        "artikel_id": 18,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Sizilianische Sonne – Zitrone, Apfel und Zedernholz.",
        "kopfnoten": "Sizilianische Zitrone, Apfel, Glöckchen",
        "herznoten": "Jasmin, Bambus, Weiße Rose",
        "basisnoten": "Zedernholz, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8057971188178_c.jpeg?w=600&q=80"
    },
    {
        "id": 33,
        "artikel_id": 18,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Sizilianische Sonne – Zitrone, Apfel und Zedernholz.",
        "kopfnoten": "Sizilianische Zitrone, Apfel, Glöckchen",
        "herznoten": "Jasmin, Bambus, Weiße Rose",
        "basisnoten": "Zedernholz, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8057971188246.jpg?w=600&q=80"
    },
    {
        "id": 34,
        "artikel_id": 19,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Der Pionier der Unisex-Düfte – clean und zeitlos.",
        "kopfnoten": "Bergamotte, Papaya, Ananas, Kardamom",
        "herznoten": "Rose, Jasmin, Veilchen, Muskatnuss",
        "basisnoten": "Zedernholz, Amber, Moschus, Sandelholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/0/8/088300107681_c.jpg?w=600&q=80"
    },
    {
        "id": 35,
        "artikel_id": 20,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Die italienische Riviera in einem Flakon – luxuriöse Frische.",
        "kopfnoten": "Bergamotte, Mandarine, Zitrone, Bitterorange",
        "herznoten": "Neroli, Afrikanische Orangenblüte, Rosmarin",
        "basisnoten": "Amber, Moschus, Angelikawurzel",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/8/888066023788-1_live.jpeg"
    },
    {
        "id": 36,
        "artikel_id": 21,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Der erste moderne Herrenduft – elegant seit 1966.",
        "kopfnoten": "Zitrone, Bergamotte, Rosmarin",
        "herznoten": "Jasmin, Koriander, Basilikum",
        "basisnoten": "Vetiver, Eichenmoos, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348900627505-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 37,
        "artikel_id": 21,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Der erste moderne Herrenduft – elegant seit 1966.",
        "kopfnoten": "Zitrone, Bergamotte, Rosmarin",
        "herznoten": "Jasmin, Koriander, Basilikum",
        "basisnoten": "Vetiver, Eichenmoos, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348900627505-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 38,
        "artikel_id": 22,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Kristallklar und strahlend – ein blumig-frischer Traum.",
        "kopfnoten": "Granatapfel, Yuzu, Lotusblüte",
        "herznoten": "Magnolie, Pfingstrose, Amber",
        "basisnoten": "Moschus, Mahagoni, Pflanzenambra",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg?w=600&q=80"
    },
    {
        "id": 39,
        "artikel_id": 22,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Kristallklar und strahlend – ein blumig-frischer Traum.",
        "kopfnoten": "Granatapfel, Yuzu, Lotusblüte",
        "herznoten": "Magnolie, Pfingstrose, Amber",
        "basisnoten": "Moschus, Mahagoni, Pflanzenambra",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg?w=600&q=80"
    },
    {
        "id": 40,
        "artikel_id": 23,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Wasser als Inspiration – klar, floral und ozeanisch.",
        "kopfnoten": "Lotus, Melone, Rose, Zyklame",
        "herznoten": "Maiglöckchen, Nelke, Pfingstrose",
        "basisnoten": "Tuberose, Zedernholz, Moschus, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/4/3423478400252_c.jpg?w=600&q=80"
    },
    {
        "id": 41,
        "artikel_id": 23,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Wasser als Inspiration – klar, floral und ozeanisch.",
        "kopfnoten": "Lotus, Melone, Rose, Zyklame",
        "herznoten": "Maiglöckchen, Nelke, Pfingstrose",
        "basisnoten": "Tuberose, Zedernholz, Moschus, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/4/3423478400252_c.jpg?w=600&q=80"
    },
    {
        "id": 42,
        "artikel_id": 24,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Handwerkliche Bergamotte – raffiniert und unverstellt.",
        "kopfnoten": "Bergamotte, Grapefruit, Petitgrain",
        "herznoten": "Amber, Vetiver",
        "basisnoten": "Zedernholz, Moschus",
        "bild_url": "https://media.parfumo.com/perfumes/cb/cbdc98-bergamote-22-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 43,
        "artikel_id": 25,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Gute Laune zum Aufsprühen – frisch und sonnig.",
        "kopfnoten": "Indische Mandarine, Blutorange, Grapefruit",
        "herznoten": "Orchidee, Freesie, Maiglöckchen",
        "basisnoten": "Amber, Magnolienholz",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/c/l/clinique-happy-eau-de-parfum-30-ml-020714997298.jpg?w=600&q=80"
    },
    {
        "id": 44,
        "artikel_id": 26,
        "konzentration": "Parfum",
        "beschreibung": "Oud in seiner edelsten Form – dunkel und fesselnd.",
        "kopfnoten": "Oud, Rosa Pfeffer",
        "herznoten": "Weihrauch, Damascener Rose",
        "basisnoten": "Benzoe, Amber, Himbeere",
        "bild_url": "https://media.parfumo.com/perfumes/62/626e5e-ombre-nomade-louis-vuitton_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 45,
        "artikel_id": 27,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Oud meets Sandelholz – elegant und betörend.",
        "kopfnoten": "Oud, Brasilianisches Rosenholz",
        "herznoten": "Kardamom, Sandelholz, Szechuan-Pfeffer",
        "basisnoten": "Tonkabohne, Vetiver, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/8/888066024099-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 46,
        "artikel_id": 28,
        "konzentration": "Parfum",
        "beschreibung": "Königlich, süß und opulent – inspiriert von Alexandria.",
        "kopfnoten": "Pfirsich, Pflaume, Apfel",
        "herznoten": "Oud, Rose, Jasmin",
        "basisnoten": "Amber, Vanille, Sandelholz, Moschus",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/x/e/xerjoff-oud-stars-alexandria-ii-eau-de-parfum-100-ml-8033488154967.jpg"
    },
    {
        "id": 47,
        "artikel_id": 29,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Ein goldener Abend in einem Flakon – warm und einhüllend.",
        "kopfnoten": "Styrax, Labdanum",
        "herznoten": "Amber, Benzoe",
        "basisnoten": "Vanille, Tonkabohne, Weihrauch",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700559615973-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 48,
        "artikel_id": 30,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Damascener Rose trifft Amber – der Orient à la française.",
        "kopfnoten": "Bergamotte, Grapefruit",
        "herznoten": "Damascener Rose, Guaiac-Holz",
        "basisnoten": "Amber, Moschus",
        "bild_url": "https://cdn.notinoimg.com/detail_main_mq/dior/chdamnu_aedp10_01/la-collection-privee-christian-dior-ambre-nuit___140904.jpg"
    },
    {
        "id": 49,
        "artikel_id": 31,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Rauch, Weihrauch und pure Dramatik – ein Meisterwerk.",
        "kopfnoten": "Oregano, Opoponax, Pimento",
        "herznoten": "Weihrauch, Myrrhe, Labdanum",
        "basisnoten": "Sandelholz, Oud, Amber, Agarholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/7/0/701666410058_c.jpg?w=600&q=80"
    },
    {
        "id": 50,
        "artikel_id": 32,
        "konzentration": "Parfum",
        "beschreibung": "Dunkel, harzig und hypnotisch – nichts für schwache Nerven.",
        "kopfnoten": "Kaffee, Tabak",
        "herznoten": "Cannabis-Akkord, Oud, Weihrauch",
        "basisnoten": "Holzige Noten, Harze",
        "bild_url": "https://media.parfumo.com/perfumes/54/54f7d0-black-afgano-extrait-de-parfum-nasomatto_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 51,
        "artikel_id": 33,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Opulenter Oud trifft samtene Rose – orientalischer Luxus.",
        "kopfnoten": "Veilchen, Bulgarische Rose",
        "herznoten": "Türkisches Rosenöl, Benzoe",
        "basisnoten": "Oud, Moschus, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700559611418-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 52,
        "artikel_id": 33,
        "konzentration": "Extrait de Parfum",
        "beschreibung": "Opulenter Oud trifft samtene Rose – orientalischer Luxus.",
        "kopfnoten": "Veilchen, Bulgarische Rose",
        "herznoten": "Türkisches Rosenöl, Benzoe",
        "basisnoten": "Oud, Moschus, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700559611418-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 53,
        "artikel_id": 34,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Apfel, Mandel und Vanille – kühne maskuline Wärme.",
        "kopfnoten": "Apfel, Mandel, Bergamotte",
        "herznoten": "Jasmin, Veilchen, Lavendel",
        "basisnoten": "Vanille, Sandelholz, Guaiac, Cashmeran",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700578502254_c.jpg?w=600&q=80"
    },
    {
        "id": 54,
        "artikel_id": 35,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Maskulin, aquatisch und selbstbewusst.",
        "kopfnoten": "Bergamotte, Grapefruit, Feigenblatt",
        "herznoten": "Violett, Papyrus, Patchouli, Ambroxan",
        "basisnoten": "Moschus, Tonkabohne, Safran, Weihrauch",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-toilette-30-ml-8011003825721.jpg?w=600&q=80"
    },
    {
        "id": 55,
        "artikel_id": 35,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Maskulin, aquatisch und selbstbewusst.",
        "kopfnoten": "Bergamotte, Grapefruit, Feigenblatt",
        "herznoten": "Violett, Papyrus, Patchouli, Ambroxan",
        "basisnoten": "Moschus, Tonkabohne, Safran, Weihrauch",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-toilette-30-ml-8011003825721.jpg?w=600&q=80"
    },
    {
        "id": 56,
        "artikel_id": 36,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Erde und Himmel – mineralisch, holzig, einzigartig.",
        "kopfnoten": "Grapefruit, Orange",
        "herznoten": "Pfeffer, Geranium, Patchouli",
        "basisnoten": "Vetiver, Benzoe, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/h/e/hermes-terre-d-hermes---eau-de-toilette-50-ml-3346130009610.jpg?w=600&q=80"
    },
    {
        "id": 57,
        "artikel_id": 36,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Erde und Himmel – mineralisch, holzig, einzigartig.",
        "kopfnoten": "Grapefruit, Orange",
        "herznoten": "Pfeffer, Geranium, Patchouli",
        "basisnoten": "Vetiver, Benzoe, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/h/e/hermes-terre-d-hermes---eau-de-toilette-50-ml-3346130009610.jpg?w=600&q=80"
    },
    {
        "id": 58,
        "artikel_id": 36,
        "konzentration": "Parfum",
        "beschreibung": "Mineralisch und erdig – das Parfum enthüllt den Feuerstein im Kern.",
        "kopfnoten": "Grapefruit, Orange",
        "herznoten": "Feuerstein",
        "basisnoten": "Holzige Noten, Eichenmoos, Benzoe",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3346130013518_c.jpg?w=600&q=80"
    },
    {
        "id": 59,
        "artikel_id": 37,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Iris-Eleganz für den modernen Gentleman.",
        "kopfnoten": "Lavendel, Iris",
        "herznoten": "Iris, Ambrette, Zedernholz",
        "basisnoten": "Vetiver, Leder, Virginia-Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348900838178_c.jpg?w=600&q=80"
    },
    {
        "id": 60,
        "artikel_id": 38,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Der Business-Klassiker – Apfel, Zimt und Sandelholz.",
        "kopfnoten": "Apfel, Zitrone, Pflaume",
        "herznoten": "Geranie, Zimt, Nelke",
        "basisnoten": "Sandelholz, Zedernholz, Vetiver, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/7/3/737052351100_c.jpg?w=600&q=80"
    },
    {
        "id": 61,
        "artikel_id": 38,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Der Business-Klassiker – Apfel, Zimt und Sandelholz.",
        "kopfnoten": "Apfel, Zitrone, Pflaume",
        "herznoten": "Geranie, Zimt, Nelke",
        "basisnoten": "Sandelholz, Zedernholz, Vetiver, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614229828559_c.jpg?w=600&q=80"
    },
    {
        "id": 62,
        "artikel_id": 38,
        "konzentration": "Parfum",
        "beschreibung": "Düster-elegant – Weihrauch und Leder vereint in maskuliner Tiefe.",
        "kopfnoten": "Weihrauch, Mandarine",
        "herznoten": "Feigenbaum, Schwertlilie",
        "basisnoten": "Zedernholz, Leder",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/7/3/737052351100_c.jpg?w=600&q=80"
    },
    {
        "id": 63,
        "artikel_id": 39,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Abenteuerlich und erdig – für den urbanen Entdecker.",
        "kopfnoten": "Bergamotte, Pink Pepper, Clary Sage",
        "herznoten": "Leder, Vetiver",
        "basisnoten": "Kaschmirholz, Ambrofix, Patchouli",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/m/o/montblanc-explorer-eau-de-parfum-30-ml-3386460101059.jpg?w=600&q=80"
    },
    {
        "id": 64,
        "artikel_id": 40,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Düster und erdig – ein Vetiver-Meisterwerk zum kleinen Preis.",
        "kopfnoten": "Zypressen",
        "herznoten": "Vetiver",
        "basisnoten": "Kaschmir, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/l/a/lalique-encre-noire-eau-de-toilette-50-ml-3454960022515.jpg?w=600&q=80"
    },
    {
        "id": 65,
        "artikel_id": 41,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Klassisch und raffiniert – maskulin mit modernem Twist.",
        "kopfnoten": "Iris, Lavendel",
        "herznoten": "Iris, Orris",
        "basisnoten": "Patschuli, Zedernholz",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872424982.jpg?w=600&q=80"
    },
    {
        "id": 66,
        "artikel_id": 41,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Klassisch und raffiniert – maskulin mit modernem Twist.",
        "kopfnoten": "Iris, Lavendel",
        "herznoten": "Iris, Orris",
        "basisnoten": "Patschuli, Zedernholz",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872424982.jpg?w=600&q=80"
    },
    {
        "id": 67,
        "artikel_id": 42,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Stärke und Subtilität vereint – ein moderner Duft voller Gegensätze.",
        "kopfnoten": "Bergamotte, Schwarzer Pfeffer, Wacholder",
        "herznoten": "Zedernholz-Trio (Virginia, Atlas, Himalaya)",
        "basisnoten": "Schwarzer Pfeffer, Benzoe, Kakao",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614228838016_c.jpg?w=600&q=80"
    },
    {
        "id": 68,
        "artikel_id": 42,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Stärke und Subtilität vereint – ein moderner Duft voller Gegensätze.",
        "kopfnoten": "Bergamotte, Schwarzer Pfeffer, Wacholder",
        "herznoten": "Zedernholz-Trio (Virginia, Atlas, Himalaya)",
        "basisnoten": "Schwarzer Pfeffer, Benzoe, Kakao",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614228838016_c.jpg?w=600&q=80"
    },
    {
        "id": 69,
        "artikel_id": 43,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Lavendel, Vanille und Jasmin – feminin und selbstbestimmt.",
        "kopfnoten": "Bergamotte, Lavendel",
        "herznoten": "Jasmin, Iris",
        "basisnoten": "Vanille, Sandelholz, Coumarin",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-parfum-30-ml-3346470131385.jpg?w=600&q=80"
    },
    {
        "id": 70,
        "artikel_id": 43,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Lavendel, Vanille und Jasmin – feminin und selbstbestimmt.",
        "kopfnoten": "Bergamotte, Lavendel",
        "herznoten": "Jasmin, Iris",
        "basisnoten": "Vanille, Sandelholz, Coumarin",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-parfum-30-ml-3346470131385.jpg?w=600&q=80"
    },
    {
        "id": 71,
        "artikel_id": 44,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Frisch, blumig und mutig – der Duft der Liebe.",
        "kopfnoten": "Blutorange, Mandarine",
        "herznoten": "Rose, Pfingstrose, Maiglöckchen, Iris",
        "basisnoten": "Patchouli, Moschus, Rosenholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901580069_c.jpg?w=600&q=80"
    },
    {
        "id": 72,
        "artikel_id": 44,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Frisch, blumig und mutig – der Duft der Liebe.",
        "kopfnoten": "Blutorange, Mandarine",
        "herznoten": "Rose, Pfingstrose, Maiglöckchen, Iris",
        "basisnoten": "Patchouli, Moschus, Rosenholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901580069_c.jpg?w=600&q=80"
    },
    {
        "id": 73,
        "artikel_id": 45,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Zart, rund und fruchtig-blumig – wie ein sanfter Frühling.",
        "kopfnoten": "Quitte, Grapefruit",
        "herznoten": "Jasmin, Hyazinthe, Rose",
        "basisnoten": "Weißer Moschus, Iris, Amber, Virginia-Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891262605-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 74,
        "artikel_id": 45,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Zart, rund und fruchtig-blumig – wie ein sanfter Frühling.",
        "kopfnoten": "Quitte, Grapefruit",
        "herznoten": "Jasmin, Hyazinthe, Rose",
        "basisnoten": "Weißer Moschus, Iris, Amber, Virginia-Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/1/3145891263107_c.jpg?w=600&q=80"
    },
    {
        "id": 75,
        "artikel_id": 46,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Eine Explosion von Blumen – opulent und süß.",
        "kopfnoten": "Bergamotte, Grüner Tee, Freesie",
        "herznoten": "Rose, Jasmin, Orchidee, Kamelie",
        "basisnoten": "Patchouli, Moschus, Cashmeran",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3360374000004.jpg?w=600&q=80"
    },
    {
        "id": 76,
        "artikel_id": 46,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Eine Explosion von Blumen – opulent und süß.",
        "kopfnoten": "Bergamotte, Grüner Tee, Freesie",
        "herznoten": "Rose, Jasmin, Orchidee, Kamelie",
        "basisnoten": "Patchouli, Moschus, Cashmeran",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3360374000004.jpg?w=600&q=80"
    },
    {
        "id": 77,
        "artikel_id": 47,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Chypre-Eleganz – Schwarze Johannisbeere und Moschus.",
        "kopfnoten": "Schwarze Johannisbeere, Mandarine",
        "herznoten": "Rose, Mai-Rose, Freesie",
        "basisnoten": "Vanille, Patchouli, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg?w=600&q=80"
    },
    {
        "id": 78,
        "artikel_id": 47,
        "konzentration": "Parfum",
        "beschreibung": "Chypre-Eleganz – Schwarze Johannisbeere und Moschus.",
        "kopfnoten": "Schwarze Johannisbeere, Mandarine",
        "herznoten": "Rose, Mai-Rose, Freesie",
        "basisnoten": "Vanille, Patchouli, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg?w=600&q=80"
    },
    {
        "id": 79,
        "artikel_id": 48,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Ein Blumenstrauß der edelsten Art – zeitloser Luxus.",
        "kopfnoten": "Magnolie, Melone, Pfirsich, Birne, Bergamotte",
        "herznoten": "Rose, Jasmin, Veilchen, Maiglöckchen",
        "basisnoten": "Amber, Moschus, Brombeere, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901738200-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 80,
        "artikel_id": 48,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Ein Blumenstrauß der edelsten Art – zeitloser Luxus.",
        "kopfnoten": "Magnolie, Melone, Pfirsich, Birne, Bergamotte",
        "herznoten": "Rose, Jasmin, Veilchen, Maiglöckchen",
        "basisnoten": "Amber, Moschus, Brombeere, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3348901738200-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 81,
        "artikel_id": 49,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Pudrig, rosenblätter-weich und dezent – eine femininite Rose.",
        "kopfnoten": "Pfingstrose, Litschi, Freesie",
        "herznoten": "Rose, Maiglöckchen, Magnolie",
        "basisnoten": "Amber, Zedernholz, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614229147261_c.jpg?w=600&q=80"
    },
    {
        "id": 82,
        "artikel_id": 50,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Frisch, jung und verspielt – wie ein Gänseblümchenfeld.",
        "kopfnoten": "Erdbeere, Veilchenblätter, Blutorange",
        "herznoten": "Gardenie, Jasmin, Veilchen",
        "basisnoten": "Moschus, Vanille, Weißes Holz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/0/3/031655513034_c.jpg?w=600&q=80"
    },
    {
        "id": 83,
        "artikel_id": 51,
        "konzentration": "Parfum",
        "beschreibung": "Intensiv und süchtig machend – sinnliche Blüten auf cremigem Sandelholz.",
        "kopfnoten": "Neroliöl, Orangenblüten-Absolut",
        "herznoten": "Gesalzener Pistazienakkord",
        "basisnoten": "Cremiger Sandelholzakkord, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273760713-1_c_live.jpg"
    },
    {
        "id": 84,
        "artikel_id": 52,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Tief in den Ozean eintauchen – aquatisch und aromatisch.",
        "kopfnoten": "Bergamotte, Grüne Mandarine, Aquatische Noten",
        "herznoten": "Rosmarin, Lavendel, Zypresse",
        "basisnoten": "Moschus, Patchouli, Amber, Mineralische Noten",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273953771.jpg?w=600&q=80"
    },
    {
        "id": 85,
        "artikel_id": 53,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Der Klassiker unter den Aqua-Düften seit 1988.",
        "kopfnoten": "Lavendel, Koriander, Minze, Rosmarin",
        "herznoten": "Jasmin, Geranium, Sandelholz",
        "basisnoten": "Zedernholz, Tabak, Moschus, Amber",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/4/3414202000572_c.jpg?w=600&q=80"
    },
    {
        "id": 86,
        "artikel_id": 54,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Griechische Mythologie – Minze, Apfel und Tonkabohne.",
        "kopfnoten": "Minze, Grüner Apfel, Zitrone",
        "herznoten": "Tonkabohne, Ambroxan, Geranium",
        "basisnoten": "Vanille, Vetiver, Eichenmoos, Virginia-Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8011003809196_c.jpg?w=600&q=80"
    },
    {
        "id": 87,
        "artikel_id": 54,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Warm und verwurzelt – die orientalisch-holzige Facette des Eros.",
        "kopfnoten": "Minze, Kandierter Apfel, Zitrone, Mandarine",
        "herznoten": "Ambroxan, Geranium, Muskatellersalbei",
        "basisnoten": "Vanille, Zedernholz, Sandelholz, Bitterorange, Patchouli, Leder",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8011003845354-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 88,
        "artikel_id": 54,
        "konzentration": "Parfum",
        "beschreibung": "Würzig und geheimnisvoll – die intensivste Interpretation des griechischen Gottes.",
        "kopfnoten": "Minze, Zitrone, Schwarzer Pfeffer, Elemi, Litsea Cubeba",
        "herznoten": "Grüner Apfel, Geranium, Lavendel, Salbei",
        "basisnoten": "Tonkabohne, Amber, Vanille, Patchouli, Benzoe",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8011003809196_c.jpg?w=600&q=80"
    },
    {
        "id": 89,
        "artikel_id": 55,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Frisch und clean – mediterrane Leichtigkeit.",
        "kopfnoten": "Rosmarin, Neroli, Zitrone",
        "herznoten": "Cyclamen, Jasmin, Wisteria",
        "basisnoten": "Moschus, Sandelholz, Tonkabohne, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3351500020416-1_live.jpg?w=600&q=80"
    },
    {
        "id": 90,
        "artikel_id": 56,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Sportlich, frisch und triumphierend.",
        "kopfnoten": "Grapefruit, Marine Noten",
        "herznoten": "Jasmin, Lorbeerblatt",
        "basisnoten": "Gaiac-Holz, Patchouli, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3349668515738-1_c_live.jpg?w=600&q=80"
    },
    {
        "id": 91,
        "artikel_id": 56,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Sportlich, frisch und triumphierend.",
        "kopfnoten": "Grapefruit, Marine Noten",
        "herznoten": "Jasmin, Lorbeerblatt",
        "basisnoten": "Gaiac-Holz, Patchouli, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3349668614585_c.jpg?w=600&q=80"
    },
    {
        "id": 92,
        "artikel_id": 57,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Frisch, grün und zugänglich – ein aquatischer Alltagsduft.",
        "kopfnoten": "Grüne Blätter, Apfel",
        "herznoten": "Mimose, Lotus, Salbei",
        "basisnoten": "Zedernholz, Moschus, Amber",
        "bild_url": "https://media.parfumo.com/perfumes/13/1330e7-voyage-eau-de-toilette-nautica_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 93,
        "artikel_id": 58,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Ingwer, Neroli und Ozean – frisch und elegant.",
        "kopfnoten": "Bergamotte, Ingwer, Aquatische Noten",
        "herznoten": "Basilikum, Geranium, Fenchel",
        "basisnoten": "Vetiver, Tonkabohne, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3365440316546.jpeg"
    },
    {
        "id": 94,
        "artikel_id": 59,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Eine Geschmacksexplosion – Chili, Tabak und Leder.",
        "kopfnoten": "Grapefruit, Bergamotte, Pink Pepper, Chili",
        "herznoten": "Paprika, Safran, Zimt",
        "basisnoten": "Tabak, Vetiver, Leder",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605521515629.jpeg?w=600&q=80"
    },
    {
        "id": 95,
        "artikel_id": 59,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Eine Geschmacksexplosion – Chili, Tabak und Leder.",
        "kopfnoten": "Grapefruit, Bergamotte, Pink Pepper, Chili",
        "herznoten": "Paprika, Safran, Zimt",
        "basisnoten": "Tabak, Vetiver, Leder",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605521515629.jpeg?w=600&q=80"
    },
    {
        "id": 96,
        "artikel_id": 60,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Tabak, Honig und Lavendel – sizilianische Noblesse.",
        "kopfnoten": "Lavendel, Bergamotte, Zitrone",
        "herznoten": "Honig, Cashmeran, Zimt",
        "basisnoten": "Tabak, Tonkabohne, Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/x/e/xerjoff-xj1861-naxos-eau-de-parfum-100-ml-8033488155070.jpg"
    },
    {
        "id": 97,
        "artikel_id": 61,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Lässig-elegant – Ingwer, Tabak und Amber.",
        "kopfnoten": "Grapefruit, Koriander, Basilikum",
        "herznoten": "Ingwer, Kardamom, Orangenblüte",
        "basisnoten": "Tabak, Amber, Zedernholz, Labdanum",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8057971180479-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 98,
        "artikel_id": 61,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Lässig-elegant – Ingwer, Tabak und Amber.",
        "kopfnoten": "Grapefruit, Koriander, Basilikum",
        "herznoten": "Ingwer, Kardamom, Orangenblüte",
        "basisnoten": "Tabak, Amber, Zedernholz, Labdanum",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/0/8057971180486_c.jpg?w=600&q=80"
    },
    {
        "id": 99,
        "artikel_id": 62,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Lagerfeuer-Nostalgie – Rauch, Kastanie und Vanille.",
        "kopfnoten": "Pink Pepper, Orangenblüte, Nelke",
        "herznoten": "Roasted Chestnut, Guaiac",
        "basisnoten": "Vanille, Peru-Balsam, Kaschmir",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273185875.jpg?w=600&q=80"
    },
    {
        "id": 100,
        "artikel_id": 63,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Dunkel, würzig und verführerisch – der Nachtjäger.",
        "kopfnoten": "Zimt, Mandarine",
        "herznoten": "Tabak, Iris, Cumin",
        "basisnoten": "Zedernholz, Zypresse, Vanille, Tonkabohne",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3351500009848_c.jpg?w=600&q=80"
    },
    {
        "id": 101,
        "artikel_id": 64,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Goldenes Spektakel – Zimt, Leder und Amber.",
        "kopfnoten": "Grapefruit, Blutorange, Minze",
        "herznoten": "Rose, Zimt, Gewürze",
        "basisnoten": "Leder, Amber, Holzige Noten",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3349668612598-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 102,
        "artikel_id": 64,
        "konzentration": "Parfum",
        "beschreibung": "Sonnendurchflutetes Leder mit salzigen Akzenten – am Rand der Extreme.",
        "kopfnoten": "Tuberose, Salz, Solarnoten",
        "herznoten": "Monoiöl, Ambergris",
        "basisnoten": "Leder, Cashmeran, Labdanum, Pinie",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3349668579839_c.jpg?w=600&q=80"
    },
    {
        "id": 103,
        "artikel_id": 65,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Italienische Handwerkskunst – Leder und Iris mit Biss.",
        "kopfnoten": "Bergamotte, Myrte",
        "herznoten": "Iris, Lavendel",
        "basisnoten": "Leder, Guaiac, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272732230_c.jpg?w=600&q=80"
    },
    {
        "id": 104,
        "artikel_id": 65,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Italienische Handwerkskunst – Leder und Iris mit Biss.",
        "kopfnoten": "Bergamotte, Myrte",
        "herznoten": "Iris, Lavendel",
        "basisnoten": "Leder, Guaiac, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614272732230_c.jpg?w=600&q=80"
    },
    {
        "id": 105,
        "artikel_id": 66,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Saftige Kirsche trifft dunkle Mandel – sündhaft gut.",
        "kopfnoten": "Schwarze Kirsche, Bittermandel",
        "herznoten": "Kirschlikör, Türkische Rose",
        "basisnoten": "Peru-Balsam, Sandelholz, Vetiver, Zedernholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/8/888066107914-1_live.jpeg?w=600&q=80"
    },
    {
        "id": 106,
        "artikel_id": 67,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Reife Pfirsiche in Rum und Vanille – opulenter Gourmand.",
        "kopfnoten": "Pfirsich, Blutorange, Cardamom",
        "herznoten": "Davana, Rum, Cognac",
        "basisnoten": "Vanille, Sandelholz, Patchouli, Kaschmir",
        "bild_url": "https://media.parfumo.com/perfumes/e3/e3f5b6-bitter-peach-eau-de-parfum-tom-ford_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 107,
        "artikel_id": 68,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Eine rauchige Bar in den 1950ern – Rum, Tabak und Leder.",
        "kopfnoten": "Pink Pepper, Neroli, Zitrone",
        "herznoten": "Rum Absolue, Tabak, Clary Sage",
        "basisnoten": "Tonkabohne, Vetiver, Vanille, Styrax",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3614273185868.jpg?w=600&q=80"
    },
    {
        "id": 108,
        "artikel_id": 69,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Provokant, süß und absolut verführerisch.",
        "kopfnoten": "Blutorange, Honig, Mandarine",
        "herznoten": "Gardenie, Jasmin",
        "basisnoten": "Karamell, Patchouli, Beeswax, Lakritz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/4/8435415059084-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 109,
        "artikel_id": 70,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Mandarine, Pfirsich und Karamell – ein süßer Traum.",
        "kopfnoten": "Mandarine, Pfirsich, Orange",
        "herznoten": "Karamell, Orange, Jasmin",
        "basisnoten": "Sandelholz, Zedernholz, Guaiac",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/6/3605521880147.jpeg?w=600&q=80"
    },
    {
        "id": 110,
        "artikel_id": 71,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Marshmallow und Neroli – romantisch und süchtig machend.",
        "kopfnoten": "Bergamotte, Neroli, Pink Pepper",
        "herznoten": "Orange Blossom, Iris, Rose",
        "basisnoten": "Marshmallow, Zucker, Vanille, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/7/3700550218289-1_c_live.jpeg?w=600&q=80"
    },
    {
        "id": 111,
        "artikel_id": 72,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Salzig-süß – Vanille trifft salzige Noten.",
        "kopfnoten": "Grüne Mandarine, Aquatische Noten",
        "herznoten": "Jasmin, Salzige Vanille",
        "basisnoten": "Kaschmir, Amber, Sandelholz",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/3/3/3349668572083.jpg?w=600&q=80"
    },
    {
        "id": 112,
        "artikel_id": 73,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Sandelholz, Leder und Karotte – ikonisch und unverwechselbar.",
        "kopfnoten": "Kardamom, Iris, Veilchen",
        "herznoten": "Ambrox, Iso E Super",
        "basisnoten": "Sandelholz, Zedernholz, Leder, Moschus",
        "bild_url": "https://media.parfumo.com/perfumes/81/818cc5-santal-33-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 113,
        "artikel_id": 74,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Molekular, modern und einzigartig – Ambroxan pur.",
        "kopfnoten": "Ambroxan, Moschus",
        "herznoten": "Jasmin, Birne",
        "basisnoten": "Ambergris, Moschusblüte",
        "bild_url": "https://media.parfumo.com/perfumes/3c/3cd55f-another-13-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1"
    },
    {
        "id": 114,
        "artikel_id": 75,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Süchtig machend – Lavendel, Sandelholz und Cashmeran.",
        "kopfnoten": "Lavendel, Petitgrain",
        "herznoten": "Cashmeran, Sandelholz",
        "basisnoten": "Moschus, Vanille, Amber",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/i/n/initio-rehab-eau-de-parfum-90-ml-3701415900035.jpg"
    },
    {
        "id": 115,
        "artikel_id": 76,
        "konzentration": "Parfum",
        "beschreibung": "Fruchtig-holzig – Ananas und Birke in perfekter Balance.",
        "kopfnoten": "Ananas, Grapefruit, Bergamotte",
        "herznoten": "Jasmin, Patchouli, Rose",
        "basisnoten": "Eichenmoos, Sandelholz, Birke, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/6/8681008055487_c.jpg?w=600&q=80"
    },
    {
        "id": 116,
        "artikel_id": 77,
        "konzentration": "Parfum",
        "beschreibung": "Vanille-Lavendel-Meisterwerk – warm und berauschend.",
        "kopfnoten": "Bergamotte, Orangenblüte, Kardamom",
        "herznoten": "Vanille, Orchidee",
        "basisnoten": "Sandelholz, Tonkabohne, Bourbon-Vanille",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/8/6/8681008055388_c.jpg?w=600&q=80"
    },
    {
        "id": 117,
        "artikel_id": 78,
        "konzentration": "Eau de Toilette",
        "beschreibung": "Ein einzelnes Molekül – Iso E Super in reiner Form.",
        "kopfnoten": "Iso E Super",
        "herznoten": "Iso E Super",
        "basisnoten": "Iso E Super",
        "bild_url": "https://cdn.notinoimg.com/detail_main_mq/escentric-molecules/5060103310074_01-o/molecule-01___151230.jpg"
    },
    {
        "id": 118,
        "artikel_id": 79,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Frisch, blumig und maskulin-elegant – wie ein Spiegelbild.",
        "kopfnoten": "Rosmarin, Pink Pepper, Neroli",
        "herznoten": "Jasmin, Iris, Rose, Ylang-Ylang",
        "basisnoten": "Sandelholz, Zedernholz, Vetiver, Moschus",
        "bild_url": "https://cdn.flaconi.net/media/catalog/product/7/0/701666410201_c.jpg?w=600&q=80"
    },
    {
        "id": 119,
        "artikel_id": 80,
        "konzentration": "Eau de Parfum",
        "beschreibung": "Mandel, Vanille und Sandelholz – himmlisch weich.",
        "kopfnoten": "Bergamotte, Heliotrope",
        "herznoten": "Mandel, Lavendel, Jasmin",
        "basisnoten": "Vanille, Sandelholz, Amber, Moschus",
        "bild_url": "https://cdn.flaconi.de/media/catalog/product/p/a/parfums-de-marly-men-pegasus-eau-de-parfum-75-ml-3700578506122.jpg?w=600&q=80"
    }
];

export const artikelVarianten = [
    {
        "id": 1,
        "konzentration_id": 1,
        "ml": "30ml",
        "preis": 81,
        "bestand": 10
    },
    {
        "id": 2,
        "konzentration_id": 1,
        "ml": "60ml",
        "preis": 114,
        "bestand": 10
    },
    {
        "id": 3,
        "konzentration_id": 1,
        "ml": "100ml",
        "preis": 144,
        "bestand": 10
    },
    {
        "id": 4,
        "konzentration_id": 2,
        "ml": "60ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 5,
        "konzentration_id": 2,
        "ml": "100ml",
        "preis": 157,
        "bestand": 10
    },
    {
        "id": 6,
        "konzentration_id": 3,
        "ml": "60ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 7,
        "konzentration_id": 3,
        "ml": "100ml",
        "preis": 190,
        "bestand": 10
    },
    {
        "id": 8,
        "konzentration_id": 4,
        "ml": "60ml",
        "preis": 184,
        "bestand": 10
    },
    {
        "id": 9,
        "konzentration_id": 4,
        "ml": "100ml",
        "preis": 230,
        "bestand": 10
    },
    {
        "id": 10,
        "konzentration_id": 5,
        "ml": "50ml",
        "preis": 96,
        "bestand": 10
    },
    {
        "id": 11,
        "konzentration_id": 5,
        "ml": "100ml",
        "preis": 135,
        "bestand": 10
    },
    {
        "id": 12,
        "konzentration_id": 5,
        "ml": "150ml",
        "preis": 170,
        "bestand": 10
    },
    {
        "id": 13,
        "konzentration_id": 6,
        "ml": "50ml",
        "preis": 108,
        "bestand": 10
    },
    {
        "id": 14,
        "konzentration_id": 6,
        "ml": "100ml",
        "preis": 152,
        "bestand": 10
    },
    {
        "id": 15,
        "konzentration_id": 6,
        "ml": "150ml",
        "preis": 189,
        "bestand": 10
    },
    {
        "id": 16,
        "konzentration_id": 7,
        "ml": "50ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 17,
        "konzentration_id": 7,
        "ml": "100ml",
        "preis": 168,
        "bestand": 10
    },
    {
        "id": 18,
        "konzentration_id": 8,
        "ml": "50ml",
        "preis": 305,
        "bestand": 10
    },
    {
        "id": 19,
        "konzentration_id": 8,
        "ml": "100ml",
        "preis": 440,
        "bestand": 10
    },
    {
        "id": 20,
        "konzentration_id": 9,
        "ml": "35ml",
        "preis": 195,
        "bestand": 10
    },
    {
        "id": 21,
        "konzentration_id": 9,
        "ml": "70ml",
        "preis": 310,
        "bestand": 10
    },
    {
        "id": 22,
        "konzentration_id": 9,
        "ml": "200ml",
        "preis": 540,
        "bestand": 10
    },
    {
        "id": 23,
        "konzentration_id": 10,
        "ml": "35ml",
        "preis": 280,
        "bestand": 10
    },
    {
        "id": 24,
        "konzentration_id": 10,
        "ml": "70ml",
        "preis": 430,
        "bestand": 10
    },
    {
        "id": 25,
        "konzentration_id": 10,
        "ml": "200ml",
        "preis": 720,
        "bestand": 10
    },
    {
        "id": 26,
        "konzentration_id": 11,
        "ml": "30ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 27,
        "konzentration_id": 11,
        "ml": "50ml",
        "preis": 99,
        "bestand": 10
    },
    {
        "id": 28,
        "konzentration_id": 11,
        "ml": "75ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 29,
        "konzentration_id": 11,
        "ml": "100ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 30,
        "konzentration_id": 12,
        "ml": "50ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 31,
        "konzentration_id": 12,
        "ml": "100ml",
        "preis": 175,
        "bestand": 10
    },
    {
        "id": 32,
        "konzentration_id": 13,
        "ml": "50ml",
        "preis": 96,
        "bestand": 10
    },
    {
        "id": 33,
        "konzentration_id": 13,
        "ml": "100ml",
        "preis": 135,
        "bestand": 10
    },
    {
        "id": 34,
        "konzentration_id": 14,
        "ml": "35ml",
        "preis": 87,
        "bestand": 10
    },
    {
        "id": 35,
        "konzentration_id": 14,
        "ml": "50ml",
        "preis": 114,
        "bestand": 10
    },
    {
        "id": 36,
        "konzentration_id": 14,
        "ml": "100ml",
        "preis": 160,
        "bestand": 10
    },
    {
        "id": 37,
        "konzentration_id": 14,
        "ml": "200ml",
        "preis": 228,
        "bestand": 10
    },
    {
        "id": 38,
        "konzentration_id": 15,
        "ml": "30ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 39,
        "konzentration_id": 15,
        "ml": "50ml",
        "preis": 75,
        "bestand": 10
    },
    {
        "id": 40,
        "konzentration_id": 15,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 41,
        "konzentration_id": 15,
        "ml": "200ml",
        "preis": 135,
        "bestand": 10
    },
    {
        "id": 42,
        "konzentration_id": 16,
        "ml": "40ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 43,
        "konzentration_id": 16,
        "ml": "75ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 44,
        "konzentration_id": 16,
        "ml": "125ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 45,
        "konzentration_id": 17,
        "ml": "30ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 46,
        "konzentration_id": 17,
        "ml": "50ml",
        "preis": 92,
        "bestand": 10
    },
    {
        "id": 47,
        "konzentration_id": 17,
        "ml": "90ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 48,
        "konzentration_id": 18,
        "ml": "50ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 49,
        "konzentration_id": 18,
        "ml": "90ml",
        "preis": 160,
        "bestand": 10
    },
    {
        "id": 50,
        "konzentration_id": 19,
        "ml": "50ml",
        "preis": 92,
        "bestand": 10
    },
    {
        "id": 51,
        "konzentration_id": 19,
        "ml": "100ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 52,
        "konzentration_id": 20,
        "ml": "30ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 53,
        "konzentration_id": 20,
        "ml": "50ml",
        "preis": 185,
        "bestand": 10
    },
    {
        "id": 54,
        "konzentration_id": 20,
        "ml": "100ml",
        "preis": 295,
        "bestand": 10
    },
    {
        "id": 55,
        "konzentration_id": 21,
        "ml": "30ml",
        "preis": 70,
        "bestand": 10
    },
    {
        "id": 56,
        "konzentration_id": 21,
        "ml": "50ml",
        "preis": 97,
        "bestand": 10
    },
    {
        "id": 57,
        "konzentration_id": 21,
        "ml": "100ml",
        "preis": 131,
        "bestand": 10
    },
    {
        "id": 58,
        "konzentration_id": 22,
        "ml": "30ml",
        "preis": 50,
        "bestand": 10
    },
    {
        "id": 59,
        "konzentration_id": 22,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 60,
        "konzentration_id": 22,
        "ml": "100ml",
        "preis": 99,
        "bestand": 10
    },
    {
        "id": 61,
        "konzentration_id": 23,
        "ml": "50ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 62,
        "konzentration_id": 23,
        "ml": "100ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 63,
        "konzentration_id": 24,
        "ml": "50ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 64,
        "konzentration_id": 24,
        "ml": "100ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 65,
        "konzentration_id": 25,
        "ml": "75ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 66,
        "konzentration_id": 25,
        "ml": "125ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 67,
        "konzentration_id": 25,
        "ml": "200ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 68,
        "konzentration_id": 26,
        "ml": "30ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 69,
        "konzentration_id": 26,
        "ml": "50ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 70,
        "konzentration_id": 26,
        "ml": "80ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 71,
        "konzentration_id": 27,
        "ml": "30ml",
        "preis": 52,
        "bestand": 10
    },
    {
        "id": 72,
        "konzentration_id": 27,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 73,
        "konzentration_id": 28,
        "ml": "25ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 74,
        "konzentration_id": 28,
        "ml": "50ml",
        "preis": 92,
        "bestand": 10
    },
    {
        "id": 75,
        "konzentration_id": 28,
        "ml": "100ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 76,
        "konzentration_id": 29,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 77,
        "konzentration_id": 29,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 78,
        "konzentration_id": 30,
        "ml": "50ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 79,
        "konzentration_id": 30,
        "ml": "100ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 80,
        "konzentration_id": 31,
        "ml": "30ml",
        "preis": 38,
        "bestand": 10
    },
    {
        "id": 81,
        "konzentration_id": 31,
        "ml": "50ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 82,
        "konzentration_id": 31,
        "ml": "100ml",
        "preis": 75,
        "bestand": 10
    },
    {
        "id": 83,
        "konzentration_id": 32,
        "ml": "25ml",
        "preis": 45,
        "bestand": 10
    },
    {
        "id": 84,
        "konzentration_id": 32,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 85,
        "konzentration_id": 32,
        "ml": "100ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 86,
        "konzentration_id": 33,
        "ml": "50ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 87,
        "konzentration_id": 33,
        "ml": "100ml",
        "preis": 118,
        "bestand": 10
    },
    {
        "id": 88,
        "konzentration_id": 34,
        "ml": "50ml",
        "preis": 32,
        "bestand": 10
    },
    {
        "id": 89,
        "konzentration_id": 34,
        "ml": "100ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 90,
        "konzentration_id": 34,
        "ml": "200ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 91,
        "konzentration_id": 35,
        "ml": "30ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 92,
        "konzentration_id": 35,
        "ml": "50ml",
        "preis": 215,
        "bestand": 10
    },
    {
        "id": 93,
        "konzentration_id": 35,
        "ml": "100ml",
        "preis": 320,
        "bestand": 10
    },
    {
        "id": 94,
        "konzentration_id": 36,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 95,
        "konzentration_id": 36,
        "ml": "100ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 96,
        "konzentration_id": 36,
        "ml": "200ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 97,
        "konzentration_id": 37,
        "ml": "50ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 98,
        "konzentration_id": 37,
        "ml": "100ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 99,
        "konzentration_id": 38,
        "ml": "30ml",
        "preis": 42,
        "bestand": 10
    },
    {
        "id": 100,
        "konzentration_id": 38,
        "ml": "50ml",
        "preis": 62,
        "bestand": 10
    },
    {
        "id": 101,
        "konzentration_id": 38,
        "ml": "90ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 102,
        "konzentration_id": 39,
        "ml": "50ml",
        "preis": 75,
        "bestand": 10
    },
    {
        "id": 103,
        "konzentration_id": 39,
        "ml": "90ml",
        "preis": 105,
        "bestand": 10
    },
    {
        "id": 104,
        "konzentration_id": 40,
        "ml": "25ml",
        "preis": 40,
        "bestand": 10
    },
    {
        "id": 105,
        "konzentration_id": 40,
        "ml": "50ml",
        "preis": 60,
        "bestand": 10
    },
    {
        "id": 106,
        "konzentration_id": 40,
        "ml": "100ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 107,
        "konzentration_id": 41,
        "ml": "50ml",
        "preis": 75,
        "bestand": 10
    },
    {
        "id": 108,
        "konzentration_id": 41,
        "ml": "75ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 109,
        "konzentration_id": 42,
        "ml": "50ml",
        "preis": 172,
        "bestand": 10
    },
    {
        "id": 110,
        "konzentration_id": 42,
        "ml": "100ml",
        "preis": 280,
        "bestand": 10
    },
    {
        "id": 111,
        "konzentration_id": 43,
        "ml": "30ml",
        "preis": 35,
        "bestand": 10
    },
    {
        "id": 112,
        "konzentration_id": 43,
        "ml": "50ml",
        "preis": 50,
        "bestand": 10
    },
    {
        "id": 113,
        "konzentration_id": 43,
        "ml": "100ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 114,
        "konzentration_id": 44,
        "ml": "100ml",
        "preis": 380,
        "bestand": 10
    },
    {
        "id": 115,
        "konzentration_id": 44,
        "ml": "200ml",
        "preis": 550,
        "bestand": 10
    },
    {
        "id": 116,
        "konzentration_id": 45,
        "ml": "30ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 117,
        "konzentration_id": 45,
        "ml": "50ml",
        "preis": 185,
        "bestand": 10
    },
    {
        "id": 118,
        "konzentration_id": 45,
        "ml": "100ml",
        "preis": 295,
        "bestand": 10
    },
    {
        "id": 119,
        "konzentration_id": 46,
        "ml": "50ml",
        "preis": 240,
        "bestand": 10
    },
    {
        "id": 120,
        "konzentration_id": 46,
        "ml": "100ml",
        "preis": 370,
        "bestand": 10
    },
    {
        "id": 121,
        "konzentration_id": 47,
        "ml": "35ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 122,
        "konzentration_id": 47,
        "ml": "70ml",
        "preis": 245,
        "bestand": 10
    },
    {
        "id": 123,
        "konzentration_id": 47,
        "ml": "200ml",
        "preis": 445,
        "bestand": 10
    },
    {
        "id": 124,
        "konzentration_id": 48,
        "ml": "40ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 125,
        "konzentration_id": 48,
        "ml": "125ml",
        "preis": 260,
        "bestand": 10
    },
    {
        "id": 126,
        "konzentration_id": 48,
        "ml": "250ml",
        "preis": 380,
        "bestand": 10
    },
    {
        "id": 127,
        "konzentration_id": 49,
        "ml": "50ml",
        "preis": 195,
        "bestand": 10
    },
    {
        "id": 128,
        "konzentration_id": 49,
        "ml": "100ml",
        "preis": 305,
        "bestand": 10
    },
    {
        "id": 129,
        "konzentration_id": 50,
        "ml": "30ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 130,
        "konzentration_id": 51,
        "ml": "35ml",
        "preis": 165,
        "bestand": 10
    },
    {
        "id": 131,
        "konzentration_id": 51,
        "ml": "70ml",
        "preis": 265,
        "bestand": 10
    },
    {
        "id": 132,
        "konzentration_id": 52,
        "ml": "35ml",
        "preis": 215,
        "bestand": 10
    },
    {
        "id": 133,
        "konzentration_id": 52,
        "ml": "70ml",
        "preis": 350,
        "bestand": 10
    },
    {
        "id": 134,
        "konzentration_id": 53,
        "ml": "75ml",
        "preis": 175,
        "bestand": 10
    },
    {
        "id": 135,
        "konzentration_id": 53,
        "ml": "125ml",
        "preis": 245,
        "bestand": 10
    },
    {
        "id": 136,
        "konzentration_id": 54,
        "ml": "30ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 137,
        "konzentration_id": 54,
        "ml": "50ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 138,
        "konzentration_id": 54,
        "ml": "100ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 139,
        "konzentration_id": 54,
        "ml": "200ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 140,
        "konzentration_id": 55,
        "ml": "50ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 141,
        "konzentration_id": 55,
        "ml": "100ml",
        "preis": 105,
        "bestand": 10
    },
    {
        "id": 142,
        "konzentration_id": 56,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 143,
        "konzentration_id": 56,
        "ml": "100ml",
        "preis": 105,
        "bestand": 10
    },
    {
        "id": 144,
        "konzentration_id": 56,
        "ml": "200ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 145,
        "konzentration_id": 57,
        "ml": "50ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 146,
        "konzentration_id": 57,
        "ml": "75ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 147,
        "konzentration_id": 58,
        "ml": "75ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 148,
        "konzentration_id": 58,
        "ml": "200ml",
        "preis": 210,
        "bestand": 10
    },
    {
        "id": 149,
        "konzentration_id": 59,
        "ml": "50ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 150,
        "konzentration_id": 59,
        "ml": "100ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 151,
        "konzentration_id": 60,
        "ml": "50ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 152,
        "konzentration_id": 60,
        "ml": "100ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 153,
        "konzentration_id": 60,
        "ml": "200ml",
        "preis": 105,
        "bestand": 10
    },
    {
        "id": 154,
        "konzentration_id": 61,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 155,
        "konzentration_id": 61,
        "ml": "100ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 156,
        "konzentration_id": 62,
        "ml": "50ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 157,
        "konzentration_id": 62,
        "ml": "100ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 158,
        "konzentration_id": 63,
        "ml": "30ml",
        "preis": 42,
        "bestand": 10
    },
    {
        "id": 159,
        "konzentration_id": 63,
        "ml": "60ml",
        "preis": 62,
        "bestand": 10
    },
    {
        "id": 160,
        "konzentration_id": 63,
        "ml": "100ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 161,
        "konzentration_id": 64,
        "ml": "50ml",
        "preis": 35,
        "bestand": 10
    },
    {
        "id": 162,
        "konzentration_id": 64,
        "ml": "100ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 163,
        "konzentration_id": 65,
        "ml": "50ml",
        "preis": 60,
        "bestand": 10
    },
    {
        "id": 164,
        "konzentration_id": 65,
        "ml": "100ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 165,
        "konzentration_id": 66,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 166,
        "konzentration_id": 66,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 167,
        "konzentration_id": 67,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 168,
        "konzentration_id": 67,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 169,
        "konzentration_id": 67,
        "ml": "150ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 170,
        "konzentration_id": 68,
        "ml": "50ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 171,
        "konzentration_id": 68,
        "ml": "100ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 172,
        "konzentration_id": 68,
        "ml": "150ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 173,
        "konzentration_id": 69,
        "ml": "30ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 174,
        "konzentration_id": 69,
        "ml": "50ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 175,
        "konzentration_id": 69,
        "ml": "100ml",
        "preis": 108,
        "bestand": 10
    },
    {
        "id": 176,
        "konzentration_id": 70,
        "ml": "30ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 177,
        "konzentration_id": 70,
        "ml": "50ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 178,
        "konzentration_id": 70,
        "ml": "100ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 179,
        "konzentration_id": 71,
        "ml": "50ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 180,
        "konzentration_id": 71,
        "ml": "100ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 181,
        "konzentration_id": 72,
        "ml": "30ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 182,
        "konzentration_id": 72,
        "ml": "50ml",
        "preis": 99,
        "bestand": 10
    },
    {
        "id": 183,
        "konzentration_id": 72,
        "ml": "100ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 184,
        "konzentration_id": 73,
        "ml": "35ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 185,
        "konzentration_id": 73,
        "ml": "50ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 186,
        "konzentration_id": 73,
        "ml": "100ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 187,
        "konzentration_id": 73,
        "ml": "150ml",
        "preis": 165,
        "bestand": 10
    },
    {
        "id": 188,
        "konzentration_id": 74,
        "ml": "35ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 189,
        "konzentration_id": 74,
        "ml": "50ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 190,
        "konzentration_id": 74,
        "ml": "100ml",
        "preis": 145,
        "bestand": 10
    },
    {
        "id": 191,
        "konzentration_id": 75,
        "ml": "30ml",
        "preis": 58,
        "bestand": 10
    },
    {
        "id": 192,
        "konzentration_id": 75,
        "ml": "50ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 193,
        "konzentration_id": 75,
        "ml": "100ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 194,
        "konzentration_id": 76,
        "ml": "30ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 195,
        "konzentration_id": 76,
        "ml": "50ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 196,
        "konzentration_id": 76,
        "ml": "100ml",
        "preis": 135,
        "bestand": 10
    },
    {
        "id": 197,
        "konzentration_id": 77,
        "ml": "30ml",
        "preis": 62,
        "bestand": 10
    },
    {
        "id": 198,
        "konzentration_id": 77,
        "ml": "50ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 199,
        "konzentration_id": 77,
        "ml": "100ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 200,
        "konzentration_id": 78,
        "ml": "40ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 201,
        "konzentration_id": 78,
        "ml": "100ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 202,
        "konzentration_id": 79,
        "ml": "50ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 203,
        "konzentration_id": 79,
        "ml": "100ml",
        "preis": 118,
        "bestand": 10
    },
    {
        "id": 204,
        "konzentration_id": 80,
        "ml": "30ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 205,
        "konzentration_id": 80,
        "ml": "50ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 206,
        "konzentration_id": 80,
        "ml": "100ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 207,
        "konzentration_id": 80,
        "ml": "150ml",
        "preis": 185,
        "bestand": 10
    },
    {
        "id": 208,
        "konzentration_id": 81,
        "ml": "30ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 209,
        "konzentration_id": 81,
        "ml": "50ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 210,
        "konzentration_id": 81,
        "ml": "75ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 211,
        "konzentration_id": 82,
        "ml": "30ml",
        "preis": 45,
        "bestand": 10
    },
    {
        "id": 212,
        "konzentration_id": 82,
        "ml": "50ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 213,
        "konzentration_id": 82,
        "ml": "100ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 214,
        "konzentration_id": 83,
        "ml": "30ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 215,
        "konzentration_id": 83,
        "ml": "50ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 216,
        "konzentration_id": 83,
        "ml": "90ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 217,
        "konzentration_id": 84,
        "ml": "40ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 218,
        "konzentration_id": 84,
        "ml": "75ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 219,
        "konzentration_id": 84,
        "ml": "125ml",
        "preis": 130,
        "bestand": 10
    },
    {
        "id": 220,
        "konzentration_id": 85,
        "ml": "40ml",
        "preis": 30,
        "bestand": 10
    },
    {
        "id": 221,
        "konzentration_id": 85,
        "ml": "75ml",
        "preis": 45,
        "bestand": 10
    },
    {
        "id": 222,
        "konzentration_id": 85,
        "ml": "125ml",
        "preis": 58,
        "bestand": 10
    },
    {
        "id": 223,
        "konzentration_id": 85,
        "ml": "200ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 224,
        "konzentration_id": 86,
        "ml": "30ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 225,
        "konzentration_id": 86,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 226,
        "konzentration_id": 86,
        "ml": "100ml",
        "preis": 92,
        "bestand": 10
    },
    {
        "id": 227,
        "konzentration_id": 86,
        "ml": "200ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 228,
        "konzentration_id": 87,
        "ml": "50ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 229,
        "konzentration_id": 87,
        "ml": "100ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 230,
        "konzentration_id": 87,
        "ml": "200ml",
        "preis": 148,
        "bestand": 10
    },
    {
        "id": 231,
        "konzentration_id": 88,
        "ml": "100ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 232,
        "konzentration_id": 88,
        "ml": "200ml",
        "preis": 168,
        "bestand": 10
    },
    {
        "id": 233,
        "konzentration_id": 89,
        "ml": "30ml",
        "preis": 35,
        "bestand": 10
    },
    {
        "id": 234,
        "konzentration_id": 89,
        "ml": "50ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 235,
        "konzentration_id": 89,
        "ml": "100ml",
        "preis": 65,
        "bestand": 10
    },
    {
        "id": 236,
        "konzentration_id": 89,
        "ml": "200ml",
        "preis": 88,
        "bestand": 10
    },
    {
        "id": 237,
        "konzentration_id": 90,
        "ml": "50ml",
        "preis": 62,
        "bestand": 10
    },
    {
        "id": 238,
        "konzentration_id": 90,
        "ml": "100ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 239,
        "konzentration_id": 90,
        "ml": "150ml",
        "preis": 108,
        "bestand": 10
    },
    {
        "id": 240,
        "konzentration_id": 90,
        "ml": "200ml",
        "preis": 125,
        "bestand": 10
    },
    {
        "id": 241,
        "konzentration_id": 91,
        "ml": "50ml",
        "preis": 75,
        "bestand": 10
    },
    {
        "id": 242,
        "konzentration_id": 91,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 243,
        "konzentration_id": 92,
        "ml": "50ml",
        "preis": 18,
        "bestand": 10
    },
    {
        "id": 244,
        "konzentration_id": 92,
        "ml": "100ml",
        "preis": 25,
        "bestand": 10
    },
    {
        "id": 245,
        "konzentration_id": 93,
        "ml": "40ml",
        "preis": 52,
        "bestand": 10
    },
    {
        "id": 246,
        "konzentration_id": 93,
        "ml": "60ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 247,
        "konzentration_id": 93,
        "ml": "100ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 248,
        "konzentration_id": 94,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 249,
        "konzentration_id": 94,
        "ml": "90ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 250,
        "konzentration_id": 95,
        "ml": "50ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 251,
        "konzentration_id": 95,
        "ml": "90ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 252,
        "konzentration_id": 96,
        "ml": "50ml",
        "preis": 190,
        "bestand": 10
    },
    {
        "id": 253,
        "konzentration_id": 96,
        "ml": "100ml",
        "preis": 290,
        "bestand": 10
    },
    {
        "id": 254,
        "konzentration_id": 97,
        "ml": "30ml",
        "preis": 48,
        "bestand": 10
    },
    {
        "id": 255,
        "konzentration_id": 97,
        "ml": "50ml",
        "preis": 68,
        "bestand": 10
    },
    {
        "id": 256,
        "konzentration_id": 97,
        "ml": "100ml",
        "preis": 92,
        "bestand": 10
    },
    {
        "id": 257,
        "konzentration_id": 97,
        "ml": "150ml",
        "preis": 118,
        "bestand": 10
    },
    {
        "id": 258,
        "konzentration_id": 98,
        "ml": "50ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 259,
        "konzentration_id": 98,
        "ml": "100ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 260,
        "konzentration_id": 98,
        "ml": "150ml",
        "preis": 140,
        "bestand": 10
    },
    {
        "id": 261,
        "konzentration_id": 99,
        "ml": "30ml",
        "preis": 52,
        "bestand": 10
    },
    {
        "id": 262,
        "konzentration_id": 99,
        "ml": "100ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 263,
        "konzentration_id": 100,
        "ml": "50ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 264,
        "konzentration_id": 100,
        "ml": "100ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 265,
        "konzentration_id": 100,
        "ml": "150ml",
        "preis": 98,
        "bestand": 10
    },
    {
        "id": 266,
        "konzentration_id": 101,
        "ml": "50ml",
        "preis": 62,
        "bestand": 10
    },
    {
        "id": 267,
        "konzentration_id": 101,
        "ml": "100ml",
        "preis": 85,
        "bestand": 10
    },
    {
        "id": 268,
        "konzentration_id": 101,
        "ml": "200ml",
        "preis": 115,
        "bestand": 10
    },
    {
        "id": 269,
        "konzentration_id": 102,
        "ml": "100ml",
        "preis": 120,
        "bestand": 10
    },
    {
        "id": 270,
        "konzentration_id": 102,
        "ml": "200ml",
        "preis": 160,
        "bestand": 10
    },
    {
        "id": 271,
        "konzentration_id": 103,
        "ml": "50ml",
        "preis": 58,
        "bestand": 10
    },
    {
        "id": 272,
        "konzentration_id": 103,
        "ml": "100ml",
        "preis": 82,
        "bestand": 10
    },
    {
        "id": 273,
        "konzentration_id": 104,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 274,
        "konzentration_id": 104,
        "ml": "100ml",
        "preis": 100,
        "bestand": 10
    },
    {
        "id": 275,
        "konzentration_id": 105,
        "ml": "30ml",
        "preis": 150,
        "bestand": 10
    },
    {
        "id": 276,
        "konzentration_id": 105,
        "ml": "50ml",
        "preis": 225,
        "bestand": 10
    },
    {
        "id": 277,
        "konzentration_id": 105,
        "ml": "100ml",
        "preis": 365,
        "bestand": 10
    },
    {
        "id": 278,
        "konzentration_id": 106,
        "ml": "30ml",
        "preis": 150,
        "bestand": 10
    },
    {
        "id": 279,
        "konzentration_id": 106,
        "ml": "50ml",
        "preis": 225,
        "bestand": 10
    },
    {
        "id": 280,
        "konzentration_id": 106,
        "ml": "100ml",
        "preis": 365,
        "bestand": 10
    },
    {
        "id": 281,
        "konzentration_id": 107,
        "ml": "30ml",
        "preis": 52,
        "bestand": 10
    },
    {
        "id": 282,
        "konzentration_id": 107,
        "ml": "100ml",
        "preis": 110,
        "bestand": 10
    },
    {
        "id": 283,
        "konzentration_id": 108,
        "ml": "30ml",
        "preis": 58,
        "bestand": 10
    },
    {
        "id": 284,
        "konzentration_id": 108,
        "ml": "50ml",
        "preis": 80,
        "bestand": 10
    },
    {
        "id": 285,
        "konzentration_id": 108,
        "ml": "80ml",
        "preis": 105,
        "bestand": 10
    },
    {
        "id": 286,
        "konzentration_id": 109,
        "ml": "30ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 287,
        "konzentration_id": 109,
        "ml": "50ml",
        "preis": 78,
        "bestand": 10
    },
    {
        "id": 288,
        "konzentration_id": 109,
        "ml": "90ml",
        "preis": 108,
        "bestand": 10
    },
    {
        "id": 289,
        "konzentration_id": 110,
        "ml": "50ml",
        "preis": 235,
        "bestand": 10
    },
    {
        "id": 290,
        "konzentration_id": 111,
        "ml": "30ml",
        "preis": 52,
        "bestand": 10
    },
    {
        "id": 291,
        "konzentration_id": 111,
        "ml": "50ml",
        "preis": 72,
        "bestand": 10
    },
    {
        "id": 292,
        "konzentration_id": 111,
        "ml": "80ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 293,
        "konzentration_id": 112,
        "ml": "50ml",
        "preis": 192,
        "bestand": 10
    },
    {
        "id": 294,
        "konzentration_id": 112,
        "ml": "100ml",
        "preis": 310,
        "bestand": 10
    },
    {
        "id": 295,
        "konzentration_id": 113,
        "ml": "50ml",
        "preis": 192,
        "bestand": 10
    },
    {
        "id": 296,
        "konzentration_id": 113,
        "ml": "100ml",
        "preis": 310,
        "bestand": 10
    },
    {
        "id": 297,
        "konzentration_id": 114,
        "ml": "90ml",
        "preis": 210,
        "bestand": 10
    },
    {
        "id": 298,
        "konzentration_id": 115,
        "ml": "50ml",
        "preis": 155,
        "bestand": 10
    },
    {
        "id": 299,
        "konzentration_id": 115,
        "ml": "100ml",
        "preis": 230,
        "bestand": 10
    },
    {
        "id": 300,
        "konzentration_id": 116,
        "ml": "50ml",
        "preis": 150,
        "bestand": 10
    },
    {
        "id": 301,
        "konzentration_id": 116,
        "ml": "100ml",
        "preis": 225,
        "bestand": 10
    },
    {
        "id": 302,
        "konzentration_id": 117,
        "ml": "30ml",
        "preis": 55,
        "bestand": 10
    },
    {
        "id": 303,
        "konzentration_id": 117,
        "ml": "100ml",
        "preis": 95,
        "bestand": 10
    },
    {
        "id": 304,
        "konzentration_id": 118,
        "ml": "50ml",
        "preis": 185,
        "bestand": 10
    },
    {
        "id": 305,
        "konzentration_id": 118,
        "ml": "100ml",
        "preis": 285,
        "bestand": 10
    },
    {
        "id": 306,
        "konzentration_id": 119,
        "ml": "75ml",
        "preis": 185,
        "bestand": 10
    },
    {
        "id": 307,
        "konzentration_id": 119,
        "ml": "125ml",
        "preis": 265,
        "bestand": 10
    }
];

// Admin-User: Passwort-Hash bereits mit bcryptjs (12 Runden) erzeugt (Klartext: admin123, siehe README "Admin-Zugang")
export const adminUser = {
    "id": 1,
    "name": "Admin",
    "email": "admin@shop.de",
    "passwort": "$2b$12$Wwoaw9TF.q.bqKEVTT0e5.FkwqhyATE1rLGQ9N7kB5G8ZLrPh/qUC",
    "rolle": "admin",
    "erstellt_am": "2026-07-21"
};
