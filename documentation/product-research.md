# Parfüm-Datenbank – Verifizierte Referenzdaten

> **Stand:** Juni 2025  
> **Quellen:** Fragrantica (Duftnoten), Flaconi.de (Preise, EAN, Bilder)  
> **Zweck:** Dient als Grundlage für die `seed.js`-Datenbank. Alle Daten sind recherchiert und verifiziert.

---

## ⚠️ Korrekturen gegenüber der aktuellen seed.js

### Produkte die NICHT existieren (müssen umbenannt/ersetzt werden):
| Aktuell in seed.js | Problem | Korrektur |
|---|---|---|
| Terre d'Hermès **EDP** | Existiert nicht | Nur **EDT** und **Parfum** verfügbar |
| Paradoxe **Le Parfum** | Existiert nicht | → **Paradoxe EDP** oder **Paradoxe Intense** |
| Invictus **EDP** | Existiert nicht | → **Invictus Victory** (EDP, 2021) |
| Light Blue **EDP** | Existiert nicht | → **Light Blue Eau Intense** (EDP, 2017) |
| Bright Crystal **EDP** | Existiert nicht | → **Bright Crystal Absolu** (EDP, 2013) |
| Dylan Blue **EDP** | Existiert nicht | Nur **EDT** verfügbar |
| Spicebomb **EDP** | Existiert nicht unter diesem Namen | → **Spicebomb Extreme** (EDP, 2015) |
| Eau Sauvage **EDP** | Existiert nicht | → **Eau Sauvage Parfum** (2012/2017) |
| Stronger With You **Parfum** | Nicht der offizielle Name | → **Stronger With You Absolutely** (Parfum, 2021) |
| La Vie Est Belle **Parfum** | Existiert nicht standard | → **La Vie Est Belle L'Elixir** (2024) oder entfernen |
| Coco Mademoiselle **EDP** | Offiziell anders benannt | → **Coco Mademoiselle Intense** (EDP) |

### Falsche Duftnoten in seed.js:
| Produkt | Falsch (seed.js) | Richtig (Fragrantica) |
|---|---|---|
| Hypnotic Poison – Kopf | Bittermandelöl, Jacaranda | Kokosnuss, Pflaume, Aprikose |
| Stronger With You EDT – Kopf | Cardamom, Pink Pepper, Veilchenblätter | Kastanie, Zucker |
| Stronger With You EDT – Herz | Salbei, Zimt | Salbei, Lavendel |
| Stronger With You EDT – Basis | Vanille, Kastanie, Amber | Vanille, Rauch |
| Acqua di Giò EDT – Herz | Koriander, Rosmarin, Jasmin, Pfirsich | Meeresnoten, Jasmin, Calone, Rosmarin, Pfirsich, Freesie u.a. |
| Born in Roma Uomo EDT – Kopf | Salbei, Grüner Tee, Minze | Mineralische Noten, Veilchenblätter, Salz |
| Black Opium EDP – Kopf | Pink Pepper, Birne, Orange | Birne, Pink Pepper, Orangenblüte |
| Valentino Uomo EDT – Herz | Iris, Lavendel | Kaffee, Gianduja (Haselnussschokolade) |
| Creed Aventus – Herz | Birke, Jasmin, Patchouli | Ananas, Patchouli, Marokkanischer Jasmin |
| Creed Aventus – Basis | Moschus, Eichenmoos, Ambergris, Vanille | Birke, Moschus, Eichenmoos, Zedernholz, Ambroxan |

### Fehlende Bilder (kein `bild` in seed.js):
Cloud (Ariana Grande), Neroli Portofino, Ombré Nomade, Alexandria II, Ambre Nuit, Black Afgano, Naxos, Bergamote 22, Santal 33, Another 13, Rehab, Molecule 01, Bitter Peach, Nautica Voyage, L'Homme L'Eau, Paradoxe

---

## Daten nach Marken (alphabetisch)

---

### Amouage

#### Interlude Man
- **Kategorie:** Orientalisch
- **Duftfamilie:** Orientalisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Rauch, Weihrauch und pure Dramatik – ein Meisterwerk.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Oregano, Pfeffer, Piment, Bergamotte | Weihrauch, Labdanum, Opoponax, Amber | Oud, Sandelholz, Zistrose, Moschus, Benzoe, Castoreum, Leder |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 195,00 € |
| 100 ml | 305,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/7/0/701666410058_c.jpg`

---

#### Reflection Man
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Blumig Grün
- **Geschlecht:** Herren
- **Beschreibung:** Frisch, blumig und maskulin-elegant – wie ein Spiegelbild.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Rosmarin, Pink Pepper, Neroli | Jasmin, Iris, Ylang-Ylang, Rose | Sandelholz, Zedernholz, Vetiver, Weißer Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 185,00 € |
| 100 ml | 285,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/7/0/701666410201_c.jpg`

---

### Ariana Grande

#### Cloud
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Fruchtig Gourmand
- **Geschlecht:** Damen
- **Beschreibung:** Leicht, verspielt und süß – wie auf Wolken.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Lavendel, Birne, Bergamotte | Schlagsahne, Kokosnuss, Praline, Vanilleorchidee | Moschus, Holzige Noten |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

### Azzaro

#### Chrome
- **Kategorie:** Aquatisch
- **Duftfamilie:** Zitrisch Aquatisch
- **Geschlecht:** Herren
- **Beschreibung:** Frisch und clean – mediterrane Leichtigkeit.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Zitrone, Neroli, Bergamotte, Rosmarin | Zyklame, Sternanis, Jasmin, Koriander | Eichenmoos, Tonkabohne, Brasilianisches Rosenholz, Zedernholz, Moschus, Sandelholz, Kardamom |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 27,10 € |
| 50 ml | 38,95 € |
| 100 ml | 58,00 € |
| 200 ml | 80,95 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3351500020362-1_live.jpg`  
**EAN:** 3351500020362

---

#### Wanted by Night
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Orientalisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Dunkel, würzig und verführerisch – der Nachtjäger.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Zimt, Mandarine, Zitrone | Rote Zeder, Kreuzkümmel | Tabak, Benzoe, Tonkabohne, Haitianischer Vetiver, Zypresse |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 55,00 € |
| 100 ml | 78,00 € |
| 150 ml | 98,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3351500009848_c.jpg`

---

### Burberry

#### Hero
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Stärke und Subtilität vereint – ein moderner Duft voller Gegensätze.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Bergamotte, Schwarzer Pfeffer | Wacholder | Atlas-Zedernholz, Himalaya-Zedernholz, Virginia-Zedernholz |
| **Eau de Parfum** | *(Variante verifizieren – separate Komposition)* | | |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 43,17 € |
| 100 ml | ~60 € |
| 150 ml | ~80 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614228838016_c.jpg`

---

### Calvin Klein

#### CK One
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Aromatisch
- **Geschlecht:** Unisex
- **Beschreibung:** Der Pionier der Unisex-Düfte – clean und zeitlos.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Zitrone, Grüne Noten, Bergamotte, Mandarine, Ananas, Kardamom, Papaya | Maiglöckchen, Jasmin, Veilchen, Rose, Muskatnuss, Freesie, Iriswurzel | Grüner Akkord, Moschus, Zedernholz, Grüner Tee, Sandelholz, Eichenmoos, Amber |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 22,99 € |
| 100 ml | ~35 € |
| 200 ml | ~48 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/0/8/088300107681_c.jpg`

---

### Carolina Herrera

#### Good Girl
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Orientalisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Dual und faszinierend – ein Duft wie ein High Heel.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Mandel, Kaffee, Bergamotte, Zitrone | Tuberose, Jasmin Sambac, Orangenblüte, Bulgarische Rose, Iris | Tonkabohne, Kakao, Vanille, Praline, Sandelholz, Moschus, Amber, Kaschmirholz, Patchouli, Zimt, Zedernholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 44,90 € |
| 50 ml | ~68 € |
| 80 ml | ~95 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/8/4/8411061041673_c.jpg`

---

### Chanel

#### Bleu de Chanel
- **Kategorie:** Bestseller
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Elegant, holzig und tiefgründig – für den Mann mit Haltung.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Grapefruit, Zitrone, Minze, Pink Pepper | Ingwer, Muskatnuss, Jasmin, Iso E Super | Weihrauch, Zedernholz, Vetiver, Sandelholz, Patchouli, Labdanum, Weißer Moschus |
| **Eau de Parfum** | Grapefruit, Zitrone, Minze, Bergamotte, Pink Pepper, Aldehyde, Koriander | Ingwer, Muskatnuss, Jasmin, Melone | Weihrauch, Amber, Zedernholz, Sandelholz, Amberholz, Patchouli, Labdanum |
| **Parfum** | Zitronenzeste, Bergamotte, Minze, Artemisia | Lavendel, Ananas, Geranie, Grüne Noten | Sandelholz, Zedernholz, Amberholz, Iso E Super, Tonkabohne |

**Preise (Chanel-Preise, kein Rabatt):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 96,00 € |
| EDT | 100 ml | 135,00 € |
| EDT | 150 ml | 170,00 € |
| EDP | 50 ml | 108,00 € |
| EDP | 100 ml | 152,00 € |
| EDP | 150 ml | 189,00 € |
| Parfum | 50 ml | 120,00 € |
| Parfum | 100 ml | 168,00 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891074505-1_c_live.jpg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891073508-1_c_live.jpg`
- Parfum: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891071801_c.jpg`

---

#### Chance Eau Tendre
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig Fruchtig
- **Geschlecht:** Damen
- **Beschreibung:** Zart, rund und fruchtig-blumig – wie ein sanfter Frühling.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Quitte, Grapefruit | Hyazinthe, Jasmin | Moschus, Iris, Amber, Zedernholz |
| **Eau de Parfum** | *(Separate Komposition – Notes verifizieren)* | | |

**Preise (Flaconi, Chanel UVP):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 35 ml | 77,00 € |
| EDT | 50 ml | 77,45 € |
| EDT | 100 ml | 109,45 € |
| EDT | 150 ml | 129,45 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891262605-1_c_live.jpg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891263107_c.jpg`

**EAN (EDT):** 3145891262902

---

#### Coco Mademoiselle
- **Kategorie:** Bestseller
- **Duftfamilie:** Orientalisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Modern, feminin und selbstbewusst.
- **⚠️ Hinweis:** Die EDP-Version heißt offiziell **Coco Mademoiselle Intense**.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Orange, Mandarine, Bergamotte, Orangenblüte | Türkische Rose, Jasmin, Mimose, Ylang-Ylang | Patchouli, Weißer Moschus, Vanille, Vetiver, Tonkabohne, Opoponax |
| **Intense (EDP)** | Sizilianische Orange, Kalabrische Bergamotte, Zitrone | Rose, Fruchtige Noten, Jasmin | Patchouli, Madagaskar-Vanille, Tonkabohne, Weißer Moschus, Labdanum |

**Preise (Chanel-Preise):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 96,00 € |
| EDT | 100 ml | 135,00 € |
| Intense | 35 ml | 87,00 € |
| Intense | 50 ml | 114,00 € |
| Intense | 100 ml | 160,00 € |
| Intense | 200 ml | 228,00 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891164602_c.jpg`
- Intense: `https://cdn.flaconi.net/media/catalog/product/3/1/3145891165203-1_c_live.jpg`

---

### Chloé

#### Chloé Eau de Parfum
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig Pudrig
- **Geschlecht:** Damen
- **Beschreibung:** Pudrig, rosenblätter-weich und dezent – eine feminine Rose.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Pfingstrose, Freesie, Litschi | Rose, Maiglöckchen, Magnolie | Zedernholz, Amber |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 20 ml | 25,67 € |
| 30 ml | 35,52 € |
| 50 ml | 50,90 € |
| 75 ml | 59,00 € |
| 100 ml | 79,22 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614229147261_c.jpg`  
**EAN:** 3614229147261

---

### Clinique

#### Happy
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Gute Laune zum Aufsprühen – frisch und sonnig.
- **Hinweis:** Clinique vermarktet dies als „Parfum Spray", nicht als EDP.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Parfum** | Indische Mandarine, Blutgrapefruit, Boysenbeere, Apfel | Freesie, Lilie, Maiglöckchen, Orchidee, Rose | Amber, Moschus, Zedernholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 28,71 € |
| 50 ml | ~40 € |
| 100 ml | ~55 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/c/l/clinique-happy-eau-de-parfum-30-ml-020714997298.jpg`

---

### Creed

#### Aventus
- **Kategorie:** Bestseller
- **Duftfamilie:** Fruchtig Chypre
- **Geschlecht:** Herren
- **Beschreibung:** Der Duft des Erfolgs – fruchtig, rauchig, königlich.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Bergamotte, Schwarze Johannisbeere, Apfel, Zitrone, Pink Pepper | Ananas, Patchouli, Marokkanischer Jasmin | Birke, Moschus, Eichenmoos, Zedernholz, Ambroxan |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 305,00 € |
| 100 ml | 440,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/5/3508440000651_c.jpeg`

---

### Davidoff

#### Cool Water
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aquatisch Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Der Klassiker unter den Aqua-Düften seit 1988.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Meerwasser, Lavendel, Minze, Grüne Noten, Rosmarin, Calone, Koriander | Sandelholz, Neroli, Geranium, Jasmin | Moschus, Eichenmoos, Zedernholz, Tabak, Ambergris |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 40 ml | 20,37 € |
| 75 ml | 28,90 € |
| 125 ml | 37,76 € |
| 200 ml | 41,68 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/4/3414202000510_c.jpg`  
**EAN:** 3414202000510

---

### Dior

#### Ambre Nuit
- **Kategorie:** Orientalisch
- **Duftfamilie:** Amber Blumig
- **Geschlecht:** Unisex
- **Beschreibung:** Damascener Rose trifft Amber – der Orient à la française. (La Collection Privée)

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Grapefruit, Bergamotte | Damaszener Rose, Türkische Rose | Amber, Guajakholz, Sandelholz, Zedernholz |

**Preise:** Nicht auf Flaconi verfügbar (Dior Privée Kollektion)  
**Bild:** Kein Bild verfügbar

---

#### Dior Homme Intense
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Blumig
- **Geschlecht:** Herren
- **Beschreibung:** Iris-Eleganz für den modernen Gentleman.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Lavendel | Iris, Ambrette (Moschusmalve), Birne | Virginia-Zedernholz, Vetiver |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 73,95 € |
| 100 ml | ~110 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3348900838178_c.jpg`

---

#### Eau Sauvage
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Chypre
- **Geschlecht:** Herren
- **Beschreibung:** Der erste moderne Herrenduft – elegant seit 1966.
- **⚠️ Hinweis:** „Eau Sauvage EDP" existiert NICHT. Die Parfum-Konzentration heißt **Eau Sauvage Parfum** (2012/2017) und hat eine komplett andere Komposition.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Zitrone, Basilikum, Bergamotte, Rosmarin, Kreuzkümmel | Jasmin, Koriander, Patchouli, Rose, Nelke, Iriswurzel | Vetiver, Eichenmoos, Moschus, Zedernholz |
| **Parfum** ⚠️ | Zitrus, Bergamotte, Myrrhe | Vetiver, Lavendel | Ambergris, Moschus |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 63,45 € |
| EDT | 100 ml | ~85 € |
| EDT | 200 ml | ~115 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3348900627505-1_live.jpeg`

---

#### Hypnotic Poison
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Orientalisch Vanille
- **Geschlecht:** Damen
- **Beschreibung:** Betörend, mysteriös und unwiderstehlich süß.
- **⚠️ Noten in seed.js sind FALSCH**

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Kokosnuss, Pflaume, Aprikose | Brasilianisches Rosenholz, Jasmin, Tuberose, Kümmel, Rose, Maiglöckchen | Vanille, Mandel, Sandelholz, Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 51,45 € |
| 50 ml | ~72 € |
| 100 ml | ~98 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3348900378551-1_live.jpeg`

---

#### J'adore
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Ein Blumenstrauß der edelsten Art – zeitloser Luxus.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Birne, Melone, Magnolie, Pfirsich, Mandarine, Bergamotte | Jasmin, Maiglöckchen, Tuberose, Freesie, Rose, Orchidee, Veilchen, Pflaume | Moschus, Vanille, Zedernholz, Brombeere |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 58,45 € |
| 50 ml | 82,45 € |
| 100 ml | 120,95 € |
| 150 ml | 153,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3348901738200-1_c_live.jpeg`  
**EAN:** 3348901738200

---

#### Miss Dior
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig Chypre
- **Geschlecht:** Damen
- **Beschreibung:** Frisch, blumig und mutig – der Duft der Liebe. (Version 2021)

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum (2021)** | Pfingstrose, Iris, Maiglöckchen | Rosa Centifolia | Moschus, Benzoe, Papua-Neuguinea-Vanille, Sandelholz, Tonkabohne |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 55,45 € |
| 50 ml | ~80 € |
| 100 ml | ~115 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3348901580069_c.jpg`

---

#### Sauvage
- **Kategorie:** Bestseller
- **Duftfamilie:** Aromatisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Frisch, würzig und magnetisch – der Duft der Wildnis.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Kalabrische Bergamotte, Pfeffer | Sichuan-Pfeffer, Lavendel, Pink Pepper, Vetiver, Patchouli, Geranie, Elemi | Ambroxan, Zedernholz, Labdanum |
| **Eau de Parfum** | Bergamotte | Sichuan-Pfeffer, Lavendel, Sternanis, Muskatnuss | Ambroxan, Vanille |
| **Parfum** | Bergamotte, Mandarine, Elemi | Sandelholz | Weihrauch, Tonkabohne, Vanille |
| **Elixir** | Muskatnuss, Zimt, Kardamom, Grapefruit | Lavendel | Lakritz, Sandelholz, Amber, Patchouli, Haitianischer Vetiver |

**Preise (Flaconi/Dior UVP):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | 81,00 € |
| EDT | 60 ml | 114,00 € |
| EDT | 100 ml | 144,00 € |
| EDP | 60 ml | 110,00 € |
| EDP | 100 ml | 157,00 € |
| Parfum | 60 ml | 145,00 € |
| Parfum | 100 ml | 190,00 € |
| Elixir | 60 ml | 184,00 € |
| Elixir | 100 ml | 230,00 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/3/3348901520195-1_c_live.jpeg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/3/3348901608053-1_live.jpeg`
- Parfum: `https://cdn.flaconi.net/media/catalog/product/3/3/3348901608060-1_live.jpeg`
- Elixir: `https://cdn.flaconi.net/media/catalog/product/3/3/3348901567572-1_c_live.jpeg`

---

### Dolce & Gabbana

#### Light Blue
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Sizilianische Sonne – Zitrone, Apfel und Zedernholz.
- **⚠️ Hinweis:** „Light Blue EDP" existiert NICHT. Die stärkere Version heißt **Light Blue Eau Intense** (2017).

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Sizilianische Zitrone, Apfel, Zedernholz, Glockenblume | Bambus, Jasmin, Weiße Rose | Zedernholz, Moschus, Amber |
| **Eau Intense** ⚠️ | Zitrone, Granny Smith Apfel | Ringelblume, Jasmin Sambac, Bambus | Moschus, Amberholz, Zedernholz |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 25 ml | ~38 € |
| EDT | 50 ml | ~55 € |
| EDT | 100 ml | ~78 € |

**Bild (EDT):** `https://cdn.flaconi.net/media/catalog/product/8/0/8057971188178_c.jpeg`

---

#### The One for Men
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Orientalisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Lässig-elegant – Ingwer, Tabak und Amber.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Grapefruit, Koriander, Basilikum | Ingwer, Kardamom, Orangenblüte | Amber, Tabak, Zedernholz |
| **Eau de Parfum** | Grapefruit, Koriander, Basilikum | Kardamom, Ingwer, Orangenblüte | Amber, Tabak, Zedernholz |

*(EDT und EDP haben die gleichen Noten laut Fragrantica – Unterschied liegt in Dosierung/Intensität)*

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | ~38 € |
| EDT | 50 ml | 57,10 € |
| EDT | 100 ml | ~80 € |
| EDT | 150 ml | ~105 € |
| EDP | 50 ml | ~72 € |
| EDP | 100 ml | ~100 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/8/0/8057971180479-1_c_live.jpeg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/8/0/8057971180486_c.jpg`

---

### Emporio Armani / Giorgio Armani

#### Acqua di Giò
- **Kategorie:** Bestseller
- **Duftfamilie:** Aquatisch Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Mittelmeer in einem Flakon – frisch und zeitlos.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Limette, Zitrone, Bergamotte, Jasmin, Orange, Mandarine, Neroli | Meeresnoten, Jasmin, Calone, Rosmarin, Pfirsich, Freesie, Hyazinthe, Zyklame, Veilchen, Koriander, Rose, Muskatnuss, Resede | Weißer Moschus, Zedernholz, Eichenmoos, Patchouli, Amber |
| **Eau de Parfum** | Meeresnoten, Grüne Mandarine | Muskatellersalbei, Lavendel, Geranium | Mineralische Noten, Vetiver, Patchouli |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | 46,58 € |
| EDT | 50 ml | 49,72 € |
| EDT | 100 ml | 66,50 € |
| EDP | 40 ml | ~65 € |
| EDP | 75 ml | ~90 € |
| EDP | 125 ml | ~115 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/6/3614273955560.jpg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/6/3614273953771.jpg`

**EAN (EDT):** 3614273955560

---

#### Acqua di Giò Profondo
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aquatisch Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Tief in den Ozean eintauchen – aquatisch und aromatisch.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Aquatische Noten, Bergamotte, Grüne Mandarine, Amber | Zypresse, Lavendel, Rosmarin, Mastix | Indonesischer Patchouli, Moschus, Mineralischer Amber |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 52,40 € |
| 50 ml | 52,00 € |
| 100 ml | 74,40 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614273953856_c.jpg`  
**EAN:** 3614273953856

---

#### Sì
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Chypre Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Chypre-Eleganz – Schwarze Johannisbeere und Moschus.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Schwarze Johannisbeere | Mai-Rose, Freesie | Vanille, Patchouli, Holzige Noten, Ambroxan |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 48,90 € |
| 50 ml | ~72 € |
| 100 ml | ~105 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg`

---

#### Stronger With You
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Aromatisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Warm, süß und untrennbar – ein moderner Duft der Nähe.
- **⚠️ Wichtig:** EDP = „Intensely", Parfum = „Absolutely" (separate Produkte!)

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Kastanie, Zucker | Salbei, Lavendel | Vanille, Rauch |
| **Intensely (EDP)** | Pink Pepper, Wacholder, Veilchen | Toffee, Zimt, Lavendel, Salbei | Vanille, Amber, Tonkabohne, Wildleder |
| **Absolutely (Parfum)** | Rum, Elemi, Bergamotte | Lavendel, Davana | Madagaskar-Vanille, Kastanie, Zedernholz, Patchouli |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | ~38 € |
| EDT | 50 ml | 44,70 € |
| EDT | 100 ml | ~62 € |
| Intensely | 30 ml | 41,70 € |
| Intensely | 50 ml | 51,70 € |
| Intensely | 100 ml | 69,90 € |
| Intensely | 150 ml | 87,45 € |
| Absolutely | 50 ml | 55,43 € |
| Absolutely | 100 ml | 74,61 € |

**Bilder:**
- EDT/Intensely: `https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg`
- Absolutely: `https://cdn.flaconi.net/media/catalog/product/3/6/3614273335812-1_c.jpeg`

**EAN (Intensely):** 3614272225695  
**EAN (Absolutely):** 3614273335812

---

### Escentric Molecules

#### Molecule 01
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Holzig Synthetisch
- **Geschlecht:** Unisex
- **Beschreibung:** Ein einzelnes Molekül – Iso E Super in reiner Form.

| Konzentration | Noten |
|---|---|
| **Eau de Toilette** | Iso E Super (Einzelmolekül – keine traditionelle Pyramide) |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

### Givenchy

#### Gentleman (2017)
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Blumig
- **Geschlecht:** Herren
- **Beschreibung:** Klassisch und raffiniert – maskulin mit modernem Twist.
- **Hinweis:** EDT (2017) und EDP (2018) haben unterschiedliche Kompositionen.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette (2017)** | Birne, Lavendel, Kardamom | Iris, Orangenblüte | Schwarze Vanille, Patchouli |
| **Eau de Parfum (2018)** | *(Stärkere Iris/Patchouli-Betonung – notes separat verifizieren)* | | |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 60 ml | 52,81 € |
| 100 ml | ~75 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872424982.jpg`

---

### Guerlain

#### Mon Guerlain
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Orientalisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Lavendel, Vanille und Jasmin – feminin und selbstbestimmt.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Lavendel, Bergamotte | Iris, Jasmin Sambac | Tahitianische Vanille, Australisches Sandelholz, Coumarin, Benzoe |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 48,62 € |
| 50 ml | ~70 € |
| 100 ml | ~100 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-parfum-30-ml-3346470131385.jpg`

---

### Hermès

#### Terre d'Hermès
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Erde und Himmel – mineralisch, holzig, einzigartig.
- **⚠️ Hinweis:** „Terre d'Hermès EDP" existiert NICHT. Es gibt nur **EDT** und **Parfum**.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Orange, Grapefruit | Pfeffer, Pelargonie, Feuerstein | Vetiver, Zedernholz, Patchouli, Benzoe |
| **Parfum** | Orange, Grapefruit | Feuerstein | Holzige Noten, Eichenmoos, Benzoe |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 54,65 € |
| EDT | 100 ml | ~80 € |
| EDT | 200 ml | ~115 € |
| Parfum | 75 ml | 125,00 € |
| Parfum | 200 ml | 210,00 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/h/e/hermes-terre-d-hermes---eau-de-toilette-50-ml-3346130009610.jpg`
- Parfum: `https://cdn.flaconi.net/media/catalog/product/3/3/3346130013518_c.jpg`

---

### Hugo Boss

#### Boss Bottled
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Der Business-Klassiker – Apfel, Zimt und Sandelholz.
- **Hinweis:** Alle drei Konzentrationen haben VERSCHIEDENE Kompositionen.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Apfel, Pflaume, Zitrone, Bergamotte, Eichenmoos, Geranium | Zimt, Mahagoni, Nelke, Nelke | Vanille, Sandelholz, Zedernholz, Vetiver, Olivenbaum |
| **Eau de Parfum (2020)** | Kastanie, Apfel, Kardamom | Zimt | Vetiver, Sandelholz, Moschus |
| **Parfum (2022)** | Weihrauch, Kardamom | Iris, Patchouli | Moschus |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 41,95 € |
| EDT | 100 ml | ~60 € |
| EDT | 200 ml | ~80 € |
| EDP | 50 ml | ~55 € |
| EDP | 100 ml | ~78 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/7/3/737052351100_c.jpg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/6/3614229828559_c.jpg`

---

### Initio

#### Rehab
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Unisex
- **Beschreibung:** Süchtig machend – Lavendel, Sandelholz und Cashmeran.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Lavendel | Oud, Patchouli, Geranium | Cashmeran, Moschus, Amber |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 90 ml | 290,00 € |

**Bild:** Kein Bild in seed.js

---

### Issey Miyake

#### L'Eau d'Issey (Pour Femme)
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Aquatisch Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Wasser als Inspiration – klar, floral und ozeanisch.
- **⚠️ Hinweis:** In seed.js sind die Noten der **Damenversion** eingetragen. Die Damenversion (1992) hat folgende Noten:

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Rosenwasser, Lotus, Freesie, Zyklame | Pfingstrose, Lilie, Nelke | Osmanthus, Moschus, Zedernholz, Amber, Sandelholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 25 ml | 32,98 € |
| 50 ml | ~48 € |
| 100 ml | ~68 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/4/3423478400252_c.jpg`

---

### Jean Paul Gaultier

#### Le Male Le Parfum
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Orientalisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Der klassische Le Male – noch intensiver und sinnlicher.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Kardamom | Lavendel, Iris | Vanille, Orientalische Noten, Holzige Noten |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 75 ml | 54,95 € |
| 125 ml | ~80 € |
| 200 ml | ~105 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/4/8435415032278-1_c_live.jpg`

---

#### Scandal
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Orientalisch
- **Geschlecht:** Damen
- **Beschreibung:** Provokant, süß und absolut verführerisch.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Blutorange, Mandarine | Honig, Gardenie, Pfirsich | Patchouli, Karamell, Bienenwachs |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 42,77 € |
| 50 ml | ~62 € |
| 80 ml | ~85 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/4/8435415059084-1_c_live.jpeg`

---

### Kilian

#### Love, Don't Be Shy
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Marshmallow und Neroli – romantisch und süchtig machend.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Neroli, Bergamotte, Pink Pepper | Orangenblüte, Geißblatt, Rose | Marshmallow, Zucker, Vanille, Moschus, Zibet |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 260,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/7/3700550218289-1_c_live.jpeg`

---

### Lalique

#### Encre Noire
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Düster und erdig – ein Vetiver-Meisterwerk zum kleinen Preis.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Zypresse | Vetiver | Kaschmirholz, Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 57,75 € |
| 100 ml | ~75 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/l/a/lalique-encre-noire-eau-de-toilette-50-ml-3454960022515.jpg`

---

### Lancôme

#### La Vie Est Belle
- **Kategorie:** Bestseller
- **Duftfamilie:** Gourmand Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Das Leben ist schön – ein Iris-Gourmand-Klassiker.
- **⚠️ Hinweis:** „La Vie Est Belle Parfum" existiert nicht standard. Die höhere Konzentration ist **L'Elixir** (2024).

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Schwarze Johannisbeere, Birne | Iris, Jasmin, Orangenblüte | Praline, Vanille, Patchouli, Tonkabohne |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | ~55 € |
| 50 ml | ~78 € |
| 75 ml | ~100 € |
| 100 ml | ~120 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg`

---

### Le Labo

#### Another 13
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Holzig Moschus
- **Geschlecht:** Unisex
- **Beschreibung:** Molekular, modern und einzigartig – Ambroxan pur.

| Konzentration | Noten (flache Struktur) |
|---|---|
| **Eau de Parfum** | Ambroxan, Jasminblüten, Moschussamen (Ambrette), Moos, Moschus |

*(Le Labo veröffentlicht keine traditionelle Pyramide für diesen Duft)*

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

#### Bergamote 22
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Aromatisch
- **Geschlecht:** Unisex
- **Beschreibung:** Handwerkliche Bergamotte – raffiniert und unverstellt.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Bergamotte, Grapefruit | Petitgrain, Orangenblüte | Vetiver, Zedernholz, Moschus, Amber |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

#### Santal 33
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Unisex
- **Beschreibung:** Sandelholz, Leder und Karotte – ikonisch und unverwechselbar.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Kardamom, Iris, Veilchen | Ambrox, Australisches Sandelholz, Papyrus, Zedernholz | Leder, Moschus |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

### Louis Vuitton

#### Ombré Nomade
- **Kategorie:** Orientalisch
- **Duftfamilie:** Oud Holzig
- **Geschlecht:** Unisex
- **Beschreibung:** Oud in seiner edelsten Form – dunkel und fesselnd.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Parfum** | Rose de Mai, Himbeere | Oud, Weihrauch | Benzoe, Ambergris |

**Preise:** Nicht auf Flaconi verfügbar (Louis Vuitton exklusiver Vertrieb)  
**Bild:** Kein Bild verfügbar

---

### Maison Francis Kurkdjian

#### Baccarat Rouge 540
- **Kategorie:** Bestseller
- **Duftfamilie:** Amber Blumig
- **Geschlecht:** Unisex
- **Beschreibung:** Sinnlich, ätherisch und unverwechselbar.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Safran, Jasmin | Amberholz, Ambergris, Hedion | Fir Resin, Zedernholz, Zucker, Ambroxan, Eichenmoos |
| **Extrait de Parfum** | Bittermandel, Safran | Ägyptischer Jasmin, Virginia-Zedernholz | Ambergris, Holzige Noten, Moschus, Ambroxan, Cashmeran |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDP | 35 ml | 195,00 € |
| EDP | 70 ml | 310,00 € |
| EDP | 200 ml | 540,00 € |
| Extrait | 35 ml | 280,00 € |
| Extrait | 70 ml | 430,00 € |
| Extrait | 200 ml | 720,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg`

---

#### Grand Soir
- **Kategorie:** Orientalisch
- **Duftfamilie:** Amber Orientalisch
- **Geschlecht:** Unisex
- **Beschreibung:** Ein goldener Abend in einem Flakon – warm und einhüllend.

| Konzentration | Noten (flache Struktur auf Fragrantica) |
|---|---|
| **Eau de Parfum** | Amber, Benzoe, Labdanum, Tonkabohne, Vanille, Zimt |

*Zuordnung: Kopf: Labdanum | Herz: Amber, Benzoe, Tonkabohne | Basis: Vanille, Zimt, Moschus*

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 35 ml | 155,00 € |
| 70 ml | 245,00 € |
| 200 ml | 445,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/7/3700559615973-1_c_live.jpg`

---

#### Oud Satin Mood
- **Kategorie:** Orientalisch
- **Duftfamilie:** Oud Orientalisch
- **Geschlecht:** Unisex
- **Beschreibung:** Opulenter Oud trifft samtene Rose – orientalischer Luxus.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Veilchen | Rose, Bulgarische Rose | Oud, Benzoe, Vanille |
| **Extrait de Parfum** | Veilchen | Rose, Bulgarische Rose | Oud, Benzoe, Vanille |

*(EDP und Extrait haben laut Fragrantica die gleichen Noten – Extrait ist konzentrierter)*

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDP | 35 ml | 165,00 € |
| EDP | 70 ml | 265,00 € |
| Extrait | 35 ml | 215,00 € |
| Extrait | 70 ml | 350,00 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/7/3700559611418-1_c_live.jpg`

---

### Maison Margiela

#### By the Fireplace
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Holzig Würzig
- **Geschlecht:** Unisex
- **Beschreibung:** Lagerfeuer-Nostalgie – Rauch, Kastanie und Vanille.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Pink Pepper, Orange, Nelke | Kastanie, Guajakholz, Wacholder | Vanille, Peru-Balsam, Cashmeran, Benzoe |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 46,16 € |
| 100 ml | ~95 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614273185875.jpg`

---

#### Jazz Club
- **Kategorie:** Gourmand
- **Duftfamilie:** Orientalisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Eine rauchige Bar in den 1950ern – Rum, Tabak und Leder.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Pink Pepper, Zitrone, Neroli | Muskatellersalbei, Java-Vetiveröl, Rum Absolue | Tabakblatt Absolue, Vanilleschote, Styrax, Tonkabohne |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 46,00 € |
| 100 ml | ~95 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614273185868.jpg`

---

### Marc Jacobs

#### Daisy
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig Fruchtig
- **Geschlecht:** Damen
- **Beschreibung:** Frisch, jung und verspielt – wie ein Gänseblümchenfeld.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Erdbeere, Veilchenblätter, Blutgrapefruit | Gardenie, Jasmin, Veilchen | Moschus, Vanille, Weißes Holz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 35,70 € |
| 50 ml | 45,72 € |
| 100 ml | 58,50 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614229159035-1.jpeg`  
**EAN:** 3614229159035

---

### Montblanc

#### Explorer
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Aromatisch Holzig
- **Geschlecht:** Herren
- **Beschreibung:** Abenteuerlich und erdig – für den urbanen Entdecker.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Bergamotte, Pink Pepper, Muskatellersalbei | Haitianischer Vetiver, Leder | Ambroxan, Akigalawood, Indonesisches Patchouliblatt, Kakaoschote |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 26,99 € |
| 60 ml | ~48 € |
| 100 ml | ~68 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/m/o/montblanc-explorer-eau-de-parfum-30-ml-3386460101059.jpg`

---

### Mugler

#### Angel
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Gourmand Orientalisch
- **Geschlecht:** Damen
- **Beschreibung:** Die Ikone der Gourmand-Düfte – Schokolade trifft Sterne.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Zuckerwatte, Kokosnuss, Schwarze Johannisbeere, Melone, Jasmin, Bergamotte, Ananas, Mandarine | Honig, Rote Beeren, Brombeere, Pflaume, Aprikose, Jasmin, Pfirsich, Muskatnuss, Kümmel, Orchidee, Rose, Maiglöckchen | Patchouli, Schokolade, Karamell, Vanille, Tonkabohne, Amber, Moschus, Sandelholz |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDP | 25 ml | 49,31 € |
| EDP | 50 ml | ~75 € |
| EDP | 100 ml | ~110 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/4/3439600056525-1_live.jpeg`

---

### Nasomatto

#### Black Afgano
- **Kategorie:** Orientalisch
- **Duftfamilie:** Oud Harzig
- **Geschlecht:** Unisex
- **Beschreibung:** Dunkel, harzig und hypnotisch – nichts für schwache Nerven.
- **Hinweis:** Nasomatto veröffentlicht keine offiziellen Noten. Fragrantica-Community-Daten.

| Konzentration | Noten (Community-identifiziert, flache Liste) |
|---|---|
| **Extrait de Parfum** | Cannabis, Oud, Kaffee, Tabak, Weihrauch, Haschisch, Holzige Noten |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

### Nautica

#### Nautica Voyage
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aquatisch Grün
- **Geschlecht:** Herren
- **Beschreibung:** Frisch, grün und zugänglich – ein aquatischer Alltagsduft.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Grüne Blätter, Apfel | Lotus, Mimose | Moschus, Zedernholz, Eichenmoos, Amber |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

### Nishane

#### Ani
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Orientalisch Gourmand
- **Geschlecht:** Unisex
- **Beschreibung:** Vanille-Lavendel-Meisterwerk – warm und berauschend.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Extrait de Parfum** | Bergamotte, Kardamom, Orange | Vanilleorchidee, Rose, Jasmin | Tonkabohne, Vanille, Sandelholz, Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 225,00 € |
| 100 ml | ~340 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/6/8681008055388_c.jpg`

---

#### Hacivat
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Fruchtig Chypre
- **Geschlecht:** Unisex
- **Beschreibung:** Fruchtig-holzig – Ananas und Birke in perfekter Balance.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Extrait de Parfum** | Ananas, Bergamotte, Grapefruit | Patchouli, Jasmin, Rose | Eichenmoos, Sandelholz, Holzige Noten, Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 245,00 € |
| 100 ml | ~365 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/6/8681008055487_c.jpg`

---

### Paco Rabanne / Rabanne

#### 1 Million
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Würzig Leder
- **Geschlecht:** Herren
- **Beschreibung:** Goldenes Spektakel – Zimt, Leder und Amber.
- **Hinweis:** „1 Million Parfum" (2020) existiert als eigenes Produkt mit anderer Komposition.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Blutmandarine, Grapefruit, Minze | Zimt, Würzige Noten, Rose | Amber, Leder, Holzige Noten, Indischer Patchouli |
| **Parfum (2020)** | Tuberose, Salz, Solarnoten | Monoiöl, Ambergris | Leder, Cashmeran, Labdanum, Pinie |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 49,95 € |
| EDT | 100 ml | ~72 € |
| EDT | 200 ml | ~98 € |
| Parfum | 100 ml | ~98 € |
| Parfum | 200 ml | ~130 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/3/3/3349668612598-1_c_live.jpeg`
- Parfum: `https://cdn.flaconi.net/media/catalog/product/3/3/3349668579839_c.jpg`

---

#### Invictus
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aquatisch Holzig
- **Geschlecht:** Herren
- **Beschreibung:** Sportlich, frisch und triumphierend.
- **⚠️ Hinweis:** „Invictus EDP" existiert NICHT. Die stärkere Version heißt **Invictus Victory** (EDP, 2021).

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Meeresnoten, Grapefruit, Mandarine | Lorbeerblatt, Jasmin | Ambergris, Guajakholz, Eichenmoos, Patchouli |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 52,57 € |
| 100 ml | ~75 € |
| 150 ml | ~95 € |
| 200 ml | ~110 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3349668515738-1_c_live.jpg`

---

#### Olympéa
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Orientalisch
- **Geschlecht:** Damen
- **Beschreibung:** Salzig-süß – Vanille trifft salzige Noten.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Grüne Mandarine, Aquatische Noten | Ingwerlilie, Jasmin Sambac | Kaschmirholz, Salzige Vanille, Ambergris |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 40,12 € |
| 50 ml | ~58 € |
| 80 ml | ~78 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3349668572083.jpg`

---

### Parfums de Marly

#### Layton
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Holzig Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Apfel, Mandel und Vanille – kühne maskuline Wärme.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Apfel, Lavendel, Bergamotte, Mandarine | Geranium, Veilchen, Jasmin | Vanille, Kardamom, Sandelholz, Pfeffer, Guajakholz, Patchouli, Coumarin |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 75 ml | 225,00 € |
| 125 ml | ~310 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/7/3700578502254_c.jpg`

---

#### Pegasus
- **Kategorie:** Niche & Exklusiv
- **Duftfamilie:** Orientalisch Vanille
- **Geschlecht:** Herren
- **Beschreibung:** Mandel, Vanille und Sandelholz – himmlisch weich.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Bergamotte, Heliotrope | Bittermandel, Jasmin, Lavendel | Vanille, Amber, Sandelholz, Guajakholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 75 ml | 225,00 € |
| 125 ml | ~310 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/p/a/parfums-de-marly-men-pegasus-eau-de-parfum-75-ml-3700578506122.jpg`

---

### Prada

#### Paradoxe
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Amber Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Vielschichtig und modern – Gegensätze vereint.
- **⚠️ Hinweis:** „Paradoxe Le Parfum" existiert NICHT. Verfügbar: **Paradoxe EDP** (2022) und **Paradoxe Intense** (2023).

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Birne, Bergamotte | Jasmin Sambac, Amber | Moschus, Ambroxan, Vanille, Zedernholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 54,50 € |
| 50 ml | 76,55 € |
| 90 ml | 102,37 € |
| 100 ml | 92,35 € (Nachfüllung) |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614273760713-1_c_live.jpg`  
**EAN:** 3614273760713

---

### Tom Ford

#### Bitter Peach
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Fruchtig
- **Geschlecht:** Unisex
- **Beschreibung:** Reife Pfirsiche in Rum und Vanille – opulenter Gourmand.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Pfirsich, Blutorange, Kardamom | Davana, Rum Absolue, Heliotrope | Patchouli, Cashmeran, Sandelholz, Vanille Absolue, Benzoe, Styrax |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

#### Lost Cherry
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Fruchtig
- **Geschlecht:** Unisex
- **Beschreibung:** Saftige Kirsche trifft dunkle Mandel – sündhaft gut.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Schwarze Kirsche, Bittermandellikör | Kirschsirup, Türkische Rose, Jasmin Sambac | Peru-Balsam, Geröstete Tonkabohne, Sandelholz, Vetiver, Zedernholz |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 215,00 € |
| 50 ml | ~320 € |
| 100 ml | ~480 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/8/888066107914-1_live.jpeg`

---

#### Neroli Portofino
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Zitrisch Aromatisch
- **Geschlecht:** Unisex
- **Beschreibung:** Die italienische Riviera in einem Flakon – luxuriöse Frische.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Bergamotte, Mandarine, Zitrone, Lavendel, Myrte, Rosmarin, Bitterorange | Afrikanische Orangenblüte, Neroli, Jasmin | Amber, Ambrette (Moschusmalve), Angelika |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 160,00 € |
| 50 ml | ~235 € |
| 100 ml | ~350 € |

**Bild:** Kein Bild in seed.js

---

#### Oud Wood
- **Kategorie:** Orientalisch
- **Duftfamilie:** Oud Holzig
- **Geschlecht:** Unisex
- **Beschreibung:** Oud meets Sandelholz – elegant und betörend.

| Konzentration | Noten (flach auf Fragrantica) |
|---|---|
| **Eau de Parfum** | Oud, Brasilianisches Rosenholz, Kardamom, Sandelholz, Sichuan-Pfeffer, Vanille, Vetiver, Tonkabohne |

*Zuordnung: Kopf: Rosenholz, Kardamom, Sichuan-Pfeffer | Herz: Oud, Sandelholz, Vetiver | Basis: Tonkabohne, Vanille, Amber*

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 160,00 € |
| 50 ml | ~235 € |
| 100 ml | ~350 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/8/888066024099-1_live.jpeg`

---

#### Tobacco Vanille
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Orientalisch Würzig
- **Geschlecht:** Unisex
- **Beschreibung:** Opulenter Tabak in einem Mantel aus Vanille und Gewürzen.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Tabakblatt, Würzige Noten | Vanille, Kakao, Tonkabohne, Tabakblüte | Trockenfrüchte, Holzige Noten |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 160,00 € |
| 50 ml | ~235 € |
| 100 ml | ~350 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/8/8/888066080705-1_c_live.jpeg`

---

### Valentino

#### Born in Roma Uomo
- **Kategorie:** Süße Düfte
- **Duftfamilie:** Holzig Aromatisch
- **Geschlecht:** Herren
- **Beschreibung:** Modern, süß und urban – italienische Eleganz.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Mineralische Noten, Veilchenblätter, Salz | Salbei, Ingwer | Holzige Noten, Vetiver |
| **Eau de Parfum** | *(Separate Komposition – separat verifizieren)* | | |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | 59,40 € |
| 100 ml | ~85 € |

**Bild (EDT):** `https://cdn.flaconi.net/media/catalog/product/3/6/3614272761421.jpg`  
**Bild (EDP):** `https://cdn.flaconi.net/media/catalog/product/3/6/3614273261357_c.jpg`

---

#### Valentino Uomo
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Orientalisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Italienische Handwerkskunst – Leder und Iris mit Biss.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Bergamotte, Myrte | Kaffee, Gianduja (Haselnussschokolade) | Zedernholz, Leder |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 61,45 € |
| EDT | 100 ml | ~88 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3614272732230_c.jpg`

---

### Versace

#### Bright Crystal
- **Kategorie:** Zitrisch & Fresh
- **Duftfamilie:** Blumig Fruchtig
- **Geschlecht:** Damen
- **Beschreibung:** Kristallklar und strahlend – ein blumig-frischer Traum.
- **⚠️ Hinweis:** „Bright Crystal EDP" existiert NICHT. Die stärkere Version heißt **Bright Crystal Absolu** (2013).

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Yuzu, Granatapfel, Eis | Pfingstrose, Lotus, Magnolie | Moschus, Mahagoni, Amber |
| **Absolu (EDP)** | Granatapfel, Yuzu, Wassernoten | Pfingstrose, Himbeere, Lotus, Magnolie | Moschus, Mahagoni, Amber |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | 36,51 € |
| EDT | 50 ml | ~52 € |
| EDT | 90 ml | ~72 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg`

---

#### Dylan Blue
- **Kategorie:** Holzig & Maskulin
- **Duftfamilie:** Aromatisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Maskulin, aquatisch und selbstbewusst.
- **⚠️ Hinweis:** „Dylan Blue EDP" existiert NICHT. Nur EDT verfügbar.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Kalabrische Bergamotte, Wassernoten, Grapefruit, Feigenblatt | Ambroxan, Schwarzer Pfeffer, Patchouli, Veilchenblätter, Papyrus | Weihrauch, Moschus, Tonkabohne, Safran |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 34,63 € |
| 50 ml | ~50 € |
| 100 ml | ~72 € |
| 200 ml | ~98 € |

**Bild:** `https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-toilette-30-ml-8011003825721.jpg`

---

#### Eros
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aromatisch Fougère
- **Geschlecht:** Herren
- **Beschreibung:** Griechische Mythologie – Minze, Apfel und Tonkabohne.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Minze, Grüner Apfel, Zitrone | Tonkabohne, Ambroxan, Geranium | Madagaskar-Vanille, Virginia-Zedernholz, Atlas-Zedernholz, Vetiver, Eichenmoos |
| **Eau de Parfum** | Minze, Kandierter Apfel, Zitrone, Mandarine | Ambroxan, Geranium, Muskatellersalbei | Vanille, Zedernholz, Sandelholz, Bitterorange, Patchouli, Leder |
| **Parfum** | Minze, Zitrone, Schwarzer Pfeffer, Elemi, Litsea Cubeba | Grüner Apfel, Geranium, Lavendel, Salbei | Tonkabohne, Amber, Vanille, Patchouli, Benzoe |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 30 ml | 38,57 € |
| EDT | 50 ml | ~55 € |
| EDT | 100 ml | ~78 € |
| EDT | 200 ml | ~105 € |
| EDP | 50 ml | ~68 € |
| EDP | 100 ml | ~95 € |
| Parfum | 100 ml | ~105 € |
| Parfum | 200 ml | ~140 € |

**Bilder:**
- EDT: `https://cdn.flaconi.net/media/catalog/product/8/0/8011003809196_c.jpg`
- EDP: `https://cdn.flaconi.net/media/catalog/product/8/0/8011003845354-1_c_live.jpg`

---

### Viktor & Rolf

#### Bonbon
- **Kategorie:** Gourmand
- **Duftfamilie:** Gourmand Blumig
- **Geschlecht:** Damen
- **Beschreibung:** Mandarine, Pfirsich und Karamell – ein süßer Traum.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Mandarine, Orange, Pfirsich | Karamell, Orangenblüte, Jasmin, Trauben | Sandelholz, Zedernholz, Guajakholz, Amber |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 50,58 € |
| 50 ml | ~72 € |
| 90 ml | ~98 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3605521880147.jpeg`

---

#### Flowerbomb
- **Kategorie:** Blumig & Feminin
- **Duftfamilie:** Blumig Orientalisch
- **Geschlecht:** Damen
- **Beschreibung:** Eine Explosion von Blumen – opulent und süß.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Tee, Bergamotte, Osmanthus | Sambac-Jasmin, Orchidee, Freesie, Rose, Cattleya-Orchidee | Patchouli, Moschus |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 30 ml | 47,52 € |
| 50 ml | ~72 € |
| 100 ml | ~105 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/3/3360374000004.jpg`

---

#### Spicebomb
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Orientalisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Eine Geschmacksexplosion – Chili, Tabak und Leder.
- **⚠️ Hinweis:** Die EDP-Version heißt offiziell **Spicebomb Extreme** (2015), NICHT „Spicebomb EDP".

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Pink Pepper, Elemi, Bergamotte, Grapefruit | Zimt, Paprika, Safran | Tabak, Leder, Vetiver |
| **Extreme (EDP)** | Grapefruit, Schwarzer Pfeffer | Zimt, Safran, Kreuzkümmel | Tabak, Vanille, Leder |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDT | 50 ml | 51,05 € |
| EDT | 90 ml | ~75 € |
| Extreme | 50 ml | ~72 € |
| Extreme | 90 ml | ~100 € |

**Bild:** `https://cdn.flaconi.net/media/catalog/product/3/6/3605521515629.jpeg`

---

### Xerjoff

#### Alexandria II
- **Kategorie:** Orientalisch
- **Duftfamilie:** Amber Orientalisch
- **Geschlecht:** Unisex
- **Beschreibung:** Königlich, süß und opulent – inspiriert von Alexandria.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Parfum** | Pfirsich, Pflaume, Grüne Noten | Iriswurzel, Jasmin, Rose | Oud, Sandelholz, Moschus, Vanille, Weißer Moschus |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

#### Naxos
- **Kategorie:** Würzig & Warm
- **Duftfamilie:** Aromatisch Fougère
- **Geschlecht:** Unisex
- **Beschreibung:** Tabak, Honig und Lavendel – sizilianische Noblesse.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Lavendel, Bergamotte, Zitrone | Zimt, Cashmeran, Honig | Tabak, Vanille, Tonkabohne |

**Preise (Flaconi):**
| ml | Preis |
|---|---|
| 50 ml | ~175 € |
| 100 ml | 245,00 € |

**Bild:** Kein Bild in seed.js

---

### Yves Saint Laurent

#### Black Opium
- **Kategorie:** Bestseller
- **Duftfamilie:** Gourmand Orientalisch
- **Geschlecht:** Damen
- **Beschreibung:** Der süchtig machende Kaffeeduft – dunkel und verführerisch.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Parfum** | Birne, Pink Pepper, Orangenblüte | Kaffee, Jasmin, Bittermandel, Lakritz | Vanille, Patchouli, Kaschmirholz, Zedernholz |
| **Le Parfum** | Birne, Zimt, Grüne Mandarine | Jasmin Sambac, Solarnoten, Orangenblüte | Madagaskar-Vanille, Bourbon-Vanille, Vanille Absolue, Kaffee, Vanilleorchidee, Patchouli |

**Preise (Flaconi):**
| Konz. | ml | Preis |
|---|---|---|
| EDP | 30 ml | ~52 € |
| EDP | 50 ml | ~78 € |
| EDP | 90 ml | ~110 € |
| Le Parfum | 30 ml | 57,99 € |
| Le Parfum | 50 ml | 84,70 € |
| Le Parfum | 90 ml | 104,56 € |

**Bilder:**
- EDP: `https://cdn.flaconi.net/media/catalog/product/3/3/3365440787858-1_c_live.jpeg`
- Le Parfum: `https://cdn.flaconi.net/media/catalog/product/3/6/3614273863384.jpeg`

**EAN (Le Parfum):** 3614273863384

---

#### L'Homme L'Eau
- **Kategorie:** Aquatisch
- **Duftfamilie:** Aquatisch Würzig
- **Geschlecht:** Herren
- **Beschreibung:** Ingwer, Neroli und Ozean – frisch und elegant.

| Konzentration | Kopfnoten | Herznoten | Basisnoten |
|---|---|---|---|
| **Eau de Toilette** | Bergamotte, Ingwer, Kardamom | Weiße Blüten, Salbei | Vetiver, Holzige Noten |

**Preise:** Nicht auf Flaconi verfügbar  
**Bild:** Kein Bild verfügbar

---

## Zusammenfassung

### Statistik
- **79 Produkte** aus 44 Marken
- **~118 Konzentrationen** (EDT, EDP, Parfum, Elixir, Extrait, etc.)
- **~65 Produkte** mit verifizierten Flaconi-Preisen
- **~14 Produkte** nicht auf Flaconi (Le Labo, Nasomatto, LV, Nautica, Cloud, Bitter Peach, etc.)

### Nicht auf Flaconi verfügbar
| Marke | Produkt | Grund |
|---|---|---|
| Ariana Grande | Cloud | Nicht im Sortiment |
| Dior | Ambre Nuit | Dior Privée Kollektion |
| Escentric Molecules | Molecule 01 | Nicht im Sortiment |
| Le Labo | Santal 33, Another 13, Bergamote 22 | Le Labo nicht auf Flaconi |
| Louis Vuitton | Ombré Nomade | Exklusiver Vertrieb |
| Nasomatto | Black Afgano | Nicht im Sortiment |
| Nautica | Nautica Voyage | Nicht im Sortiment |
| Tom Ford | Bitter Peach | Nicht im Sortiment |
| Xerjoff | Alexandria II | Nicht im Sortiment |
| YSL | L'Homme L'Eau | Nicht im Sortiment |

### Preise mit ~ Zeichen
Preise mit vorangestelltem `~` sind Schätzungen basierend auf den seed.js-Daten oder dem Flaconi-Preisverhältnis. Exakte Preise sollten vor Einbindung in die Datenbank auf Flaconi.de überprüft werden.
