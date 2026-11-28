# AuraScent – Parfüm E-Commerce Shop

> Fullstack-Webanwendung für den Verkauf von Parfüms & Düften. Läuft komplett auf **Cloudflare** — **Pages** (statisches Frontend) + **Pages Functions/Workers** (API, [Hono](https://hono.dev)) + **D1** (SQLite-kompatible Edge-Datenbank) + **KV** (Sessions) — mit einem modularen Vanilla-JS-Frontend.

---

## Inhaltsverzeichnis

- [Features](#features)
- [Tech-Stack](#tech-stack)
- [Architektur](#architektur)
- [Datenbank-Schema (ER-Diagramm)](#datenbank-schema)
- [API-Endpunkte](#api-endpunkte)
- [Frontend-Architektur](#frontend-architektur)
- [Komponentendiagramm](#komponentendiagramm)
- [Sequenzdiagramme](#sequenzdiagramme)
- [Sicherheit](#sicherheit)
- [Grenzen](#grenzen)
- [Installation & lokale Entwicklung](#installation--lokale-entwicklung)
- [Deployment (Cloudflare)](#deployment-cloudflare)
- [Projektstruktur](#projektstruktur)
- [Seed-Daten](#seed-daten)
- [Admin-Zugang](#admin-zugang)

---

## Features

| Bereich | Funktionen |
|---------|-----------|
| **Shop** | 10 Kategorien, 80 Parfüms, Konzentrations-/Größenwahl, Preisberechnung |
| **Suche** | Echtzeit-Produktsuche nach Name, Marke, Beschreibung |
| **Warenkorb** | Session-basiert, Mengenänderung, Größenwechsel, max. 10 pro Artikel |
| **Checkout** | Zweiphasiger Bestandsabzug mit optimistischem Lock (siehe [Grenzen](#grenzen)); Apple Pay / Kreditkarte / PayPal nur als Oberfläche, keine echte Zahlung |
| **Auth** | Registrierung, Login mit Rate-Limiting, bcrypt-Passwörter; Nicht-bcrypt-Alt-Hashes werden abgelehnt |
| **Wishlist** | Artikel merken, Toggle-Mechanismus, Herz-Buttons überall synchronisiert |
| **Admin** | CRUD für Artikel, Konzentrationen, Varianten, Nutzer- & Bestellübersicht |
| **UI** | Slideshow, Drag-Drawers, Modals, Grid-Overlay mit Filter/Sortierung, Scroll-Reveal |
| **Magazine** | Redaktionelle Artikel zu Duftthemen (Kontraste, Niche, Herstellungsprozess) |

---

## Tech-Stack

```
Hosting:    Cloudflare Pages (Frontend) + Pages Functions/Workers (API)
Backend:    Hono 4 (Workers-natives Router) · Cloudflare D1 (SQLite-Dialekt) · Cloudflare KV (Sessions)
Auth:       bcryptjs (12 Runden) · KV-Session mit HMAC-signiertem Cookie · KV-basiertes Login-Rate-Limiting
Frontend:   Vanilla JS (modular) · JSDoc + @ts-check Typsicherheit · CSS Custom Properties · Responsive Design
Typen:      jsconfig.json · frontend.d.ts (30+ Interfaces) · TypeScript-Prüfung im Editor ohne Build-Schritt (nicht in CI)
Database:   Cloudflare D1 · Foreign Keys · db.batch() (zweiphasiger Bestandsabzug, Rückbuchung nur in Phase 1)
Tests:      Vitest + @cloudflare/vitest-pool-workers (echte D1/KV-Bindings im Test) · 22 Tests · CI auf Node 22 und 24
```

---

## Architektur

### Systemübersicht

```mermaid
graph TB
    subgraph Client["Browser (Frontend)"]
        HTML["index.html<br>SPA-Einstieg"]
        JS["JS Modules<br>main · shop · cart · auth<br>admin · slideshow · sections · infoContent"]
        CSS["CSS Modules<br>base · header · products<br>drawers · grid · slideshow · sections · footer"]
    end

    subgraph Server["Cloudflare Pages Function (Hono)"]
        MW["Middleware<br>KV-Session · CSRF · Security Headers"]
        AUTH["auth.js<br>/api/auth/*"]
        CAT["categories.js<br>/api/kategorien"]
        CART["cart.js<br>/api/warenkorb/*"]
        ORD["orders.js<br>/api/bestellen"]
        USR["user.js<br>/api/user/*"]
        ADM["admin.js<br>/api/admin/*"]
        MID["authMiddleware<br>istEingeloggt · istAdmin"]
    end

    subgraph Data["Datenschicht"]
        DB["Cloudflare D1<br>SQLite-Dialekt"]
        KV["Cloudflare KV<br>Sessions · Rate-Limiting"]
        SEED["migrations/0002_seed.sql<br>80 Parfüms · 10 Kategorien"]
    end

    Client -->|HTTP / JSON, gleiche Origin| MW
    MW --> AUTH & CAT & CART & ORD & USR & ADM
    USR & ADM --> MID
    AUTH & CAT & CART & ORD & USR & ADM --> DB
    MW --> KV
    SEED -->|Migration| DB
```

---

## Datenbank-Schema

### ER-Diagramm

```mermaid
erDiagram
    kategorien {
        int id PK
        text name
        text slug UK
        text highlight_titel
        text highlight_text
        text highlight_farbe
    }

    artikel {
        int id PK
        int kategorie_id FK
        text name
        text marke
        text duftfamilie
        text geschlecht
    }

    artikel_konzentrationen {
        int id PK
        int artikel_id FK
        text konzentration
        text beschreibung
        text kopfnoten
        text herznoten
        text basisnoten
        text bild_url
    }

    artikel_varianten {
        int id PK
        int konzentration_id FK
        text ml
        real preis
        int bestand
    }

    users {
        int id PK
        text name
        text email UK
        text passwort
        text rolle
        text erstellt_am
    }

    bestellungen {
        int id PK
        int user_id FK
        text datum
        real gesamt
    }

    bestellung_artikel {
        int id PK
        int bestellung_id FK
        int variante_id FK
        text artikel_name
        text konzentration
        text ml
        real preis
        int menge
    }

    wishlist {
        int id PK
        int user_id FK
        int artikel_id FK
    }

    kategorien ||--o{ artikel : "enthält"
    artikel ||--o{ artikel_konzentrationen : "hat"
    artikel_konzentrationen ||--o{ artikel_varianten : "hat"
    users ||--o{ bestellungen : "bestellt"
    bestellungen ||--o{ bestellung_artikel : "enthält"
    artikel_varianten ||--o{ bestellung_artikel : "referenziert"
    users ||--o{ wishlist : "merkt"
    artikel ||--o{ wishlist : "gemerkt von"
```

### Datenmodell-Hierarchie

```
Kategorie (z.B. "Bestseller")
  └── Artikel (z.B. "Sauvage" von Dior)
       └── Konzentration (z.B. "Eau de Parfum")
            ├── Beschreibung, Noten, Bild (pro Konzentration)
            └── Variante (z.B. "100ml" → 157€, Bestand: 10)
```

---

## API-Endpunkte

### Auth (`/api/auth`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `POST` | `/register` | Registrierung (Name, E-Mail, Passwort ≥8 Zeichen, Groß+Klein+Ziffer) | ✗ |
| `POST` | `/login` | Login mit Rate-Limiting (5 Versuche / 15 Min) | ✗ |
| `POST` | `/logout` | Session zerstören | ✗ |
| `GET` | `/me` | Aktueller Benutzer (ohne sensible Daten) | ✗ |

### Kategorien (`/api/kategorien`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `GET` | `/` | Alle Kategorien mit Artikeln, Konzentrationen, Varianten, Preisen | ✗ |

### Warenkorb (`/api/warenkorb`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `GET` | `/` | Warenkorb mit vollständigen Produktdetails | ✗ |
| `POST` | `/` | Artikel hinzufügen (variante_id, menge ≤ 10) | ✗ |
| `PATCH` | `/` | Menge ändern (delta) | ✗ |
| `PUT` | `/variante` | Größe/Variante tauschen | ✗ |
| `DELETE` | `/:variante_id` | Artikel entfernen | ✗ |

### Bestellungen (`/api/bestellen`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `POST` | `/` | Bestellung aufgeben (zweiphasig: Bestand per Batch reduzieren → Bestellung speichern) | ✗ |

### User (`/api/user`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `GET` | `/bestellungen/meine` | Eigene Bestellhistorie | Login |
| `GET` | `/wishlist` | Wunschliste mit Produktdetails | Login |
| `POST` | `/wishlist` | Artikel zur Wunschliste togglen | Login |
| `DELETE` | `/wishlist/:id` | Artikel von Wunschliste entfernen | Login |

### Admin (`/api/admin`)

| Methode | Pfad | Beschreibung | Auth |
|---------|------|-------------|------|
| `GET` | `/artikel` | Alle Artikel (mit Variantenanzahl, Min-Preis) | Admin |
| `GET` | `/artikel/:id` | Artikel-Detail mit Konzentrationen + Varianten | Admin |
| `POST` | `/artikel` | Neuen Artikel anlegen | Admin |
| `PUT` | `/artikel/:id` | Artikel-Grunddaten bearbeiten | Admin |
| `DELETE` | `/artikel/:id` | Artikel löschen (CASCADE) | Admin |
| `POST` | `/konzentrationen` | Konzentration hinzufügen | Admin |
| `PUT` | `/konzentrationen/:id` | Konzentration bearbeiten | Admin |
| `DELETE` | `/konzentrationen/:id` | Konzentration löschen | Admin |
| `POST` | `/varianten` | Variante hinzufügen | Admin |
| `PUT` | `/varianten/:id` | Preis/Bestand ändern | Admin |
| `DELETE` | `/varianten/:id` | Variante löschen | Admin |
| `GET` | `/kategorien` | Alle Kategorien | Admin |
| `GET` | `/users` | Alle Nutzer | Admin |
| `GET` | `/bestellungen` | Alle Bestellungen mit Details | Admin |

---

## Frontend-Architektur

### Module und Verantwortlichkeiten

```mermaid
graph LR
    subgraph "main.js – Kern"
        STATE["Globaler State<br>alleKategorien · currentUser · wishlistIds"]
        HELPERS["Helpers<br>escapeHtml · apiFetch · konzKurz"]
        DRAG["Drag System<br>setupVerticalDrag · setupHorizontalDrag"]
        MODAL["Produkt-Modal<br>open/close · Hero · Grid"]
        INFO["Info-Modal<br>AGB · Datenschutz · Magazine"]
        SEARCH["Suche<br>toggleSearch · Ergebnisse"]
        NAV["Navigation<br>renderNav · Mobile Menu"]
    end

    subgraph "shop.js"
        MERGE["Unified Merge Buy<br>Expand/Collapse · Konz/ML/Menge"]
        KARTE["Produkt-Karte<br>erstelleKarte · Bild-Swap"]
        SLIDER["Slider<br>smoothScroll · Navigation"]
        GRID["Grid Overlay<br>Filter · Sortierung"]
    end

    subgraph "Weitere Module"
        SLIDE["slideshow.js<br>Carousel · Auto-Play · Swipe"]
        SECT["sections.js<br>Video · Feature Cards · Accordion"]
        CART["cart.js<br>Warenkorb · Checkout"]
        AUTH["auth.js<br>Login · Register · Wishlist"]
        ADMIN["admin.js<br>CRUD · Detail-View"]
        INFOC["infoContent.js<br>AGB · Datenschutz · Magazine"]
    end

    subgraph "Type Safety"
        JSCONF["jsconfig.json<br>checkJs: true"]
        TYPES["frontend.d.ts<br>30+ Interfaces"]
    end

    STATE --> MERGE & KARTE & SLIDE & AUTH & CART
    HELPERS --> MERGE & KARTE & SLIDE & SECT & AUTH & ADMIN & INFOC
    DRAG --> MODAL & INFO & CART & GRID
    TYPES --> JSCONF
```

### CSS-Module

| Datei | Zeilen | Verantwortung |
|-------|--------|--------------|
| `base.css` | 77 | CSS-Reset, Custom Properties (Farben, Spacing, Easing), Button-Stile |
| `header.css` | 472 | Feste Header-Navigation, Suche-Dropdown, Mobile Menu |
| `slideshow.css` | 385 | Carousel-Layout mit Slide-Transitions, Dots, responsive Anpassung |
| `products.css` | 859 | Produkt-Karten, Merge-Buy-System, Produkt-Modal |
| `sections.css` | 606 | Homepage-Sektionen, Video, Feature Carousel, Accordion, Banner |
| `grid.css` | 127 | Grid-Overlay mit Filter-Pills, responsive Grid-Layout |
| `drawers.css` | 1281 | Auth/Cart-Drawers, Info-Modal, Admin-Panel, Checkout, Magazine |
| `footer.css` | 59 | Footer-Layout mit Spalten-Links |

---

## Komponentendiagramm

```mermaid
graph TB
    subgraph UI["UI-Komponenten (Homepage)"]
        HERO["Hero Section<br>CTA → Grid Overlay"]
        SLIDESHOW["Slideshow<br>4 Featured Products<br>Auto-Play + Swipe"]
        KATSEKTION["Kategorie-Sektion<br>Produkt-Slider + Arrows"]
        VIDEO["Video Section<br>Muted Autoplay + Sound Toggle"]
        FEATURE["Feature Carousel<br>Product Cards + Artikel"]
        PASST["Passt Perfekt<br>Accordion + Bild-Wechsel"]
        BANNER["Newsletter Banner<br>E-Mail CTA"]
    end

    subgraph Overlays["Overlays & Drawers"]
        PM["Produkt-Modal<br>Peek → Full mit Grid"]
        GRIDOV["Grid Overlay<br>Alle Parfüms mit Filter"]
        AUTHD["Auth Drawer<br>Login · Register · User"]
        CARTD["Cart Drawer<br>Items · Checkout"]
        INFOM["Info Modal<br>Seiten · Magazine"]
        ADMINP["Admin Panel<br>CRUD · Detail-View"]
    end

    subgraph Shared["Wiederverwendbare Komponenten"]
        CARD["Produkt-Karte<br>Bild · Konz-Pills · Merge-Buy"]
        MERGEBUY["Merge Buy System<br>Konz → ML → Menge → Cart"]
        HERZB["Herz-Button<br>Wishlist Toggle"]
    end

    KATSEKTION --> CARD
    GRIDOV --> CARD
    PM --> CARD
    CARD --> MERGEBUY & HERZB
    SLIDESHOW --> MERGEBUY
```

---

## Sequenzdiagramme

### Produkt kaufen (Warenkorb → Checkout)

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant API as Worker API (Hono)
    participant DB as Cloudflare D1

    User->>UI: Klickt "Kaufen" → wählt EdP, 100ml, Menge 2
    UI->>API: POST /api/warenkorb {variante_id, menge: 2}
    API->>DB: SELECT * FROM artikel_varianten WHERE id = ?
    DB-->>API: Variante gefunden
    API-->>UI: {erfolg: true}
    UI->>UI: Badge animieren, Merge-Buy zuklappen

    User->>UI: Öffnet Warenkorb → "Zur Kasse"
    User->>UI: Klickt "Apple Pay"
    UI->>API: POST /api/bestellen
    API->>DB: Batch: UPDATE bestand WHERE bestand >= menge
    DB-->>API: Bestand ausreichend (changes=1 je Position)
    API->>DB: INSERT INTO bestellungen
    API->>DB: Batch: INSERT bestellung_artikel + DELETE reservierungen
    API-->>UI: {erfolg: true, bestellungId: 42}
    UI->>UI: Bestätigungsscreen anzeigen
```

### Benutzer-Registrierung

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant API as Worker API (Hono)
    participant DB as Cloudflare D1

    User->>UI: Füllt Registrierungsformular aus
    UI->>API: POST /api/auth/register {name, email, passwort}
    API->>API: Rate-Limit prüfen
    API->>API: Validierung (E-Mail-Format, Passwort ≥ 8 mit Groß-, Kleinbuchstabe und Ziffer)
    API->>DB: SELECT id FROM users WHERE email = ?
    DB-->>API: Nicht vorhanden
    API->>API: bcrypt.hashSync(passwort, 12)
    API->>DB: INSERT INTO users
    DB-->>API: meta.last_row_id
    API->>API: session.regenerate(), userId setzen
    API-->>UI: {erfolg: true, user: {id, name, email, rolle}}
    UI->>UI: User-Badge anzeigen, Auth-Drawer schließen
```

### Admin: Artikel bearbeiten

```mermaid
sequenceDiagram
    actor Admin
    participant UI as Admin Panel
    participant API as /api/admin
    participant DB as Cloudflare D1

    Admin->>UI: Öffnet Admin-Panel
    UI->>API: GET /api/admin/artikel
    API->>DB: SELECT a.*, k.name FROM artikel a JOIN kategorien k
    DB-->>API: Artikelliste
    API-->>UI: Artikeltabelle rendern

    Admin->>UI: Klickt auf Artikel "Sauvage"
    UI->>API: GET /api/admin/artikel/1
    API->>DB: SELECT + Konzentrationen + Varianten
    DB-->>API: Vollständiger Artikel
    API-->>UI: Detail-View rendern

    Admin->>UI: Ändert Preis einer Variante
    UI->>API: PUT /api/admin/varianten/5 {preis: 165}
    API->>DB: UPDATE artikel_varianten SET preis = 165 WHERE id = 5
    API-->>UI: {erfolg: true}
```

---

## Sicherheit

| Maßnahme | Umsetzung |
|----------|-----------|
| **CSRF-Schutz** | Origin-Prüfung (wenn der Header gesetzt ist) + zufälliges CSRF-Token in der KV-Session für alle mutierenden Requests auf `/api` |
| **Rate-Limiting** | 5 Login/Register-Versuche pro IP alle 15 Minuten, KV-basiert über Worker-Isolates hinweg (Näherungswert, siehe [Grenzen](#grenzen)) |
| **Passwort-Hashing** | bcrypt mit 12 Salt-Runden, Passwort-Policy (≥8 Zeichen, Groß-/Kleinbuchstaben, Ziffer) |
| **Alt-Hashes** | Hashes, die nicht mit `$2` beginnen, werden abgelehnt (kein automatisches Upgrade) |
| **Session-Sicherheit** | KV-Session, httpOnly-Cookie mit HMAC-Signatur (SESSION_SECRET), SameSite=Lax, Secure bei HTTPS |
| **XSS-Prävention** | `escapeHtml()` für dynamische Inhalte im Frontend, Namen werden serverseitig mit `validator.escape()` maskiert |
| **SQL-Injection** | Prepared Statements mit gebundenen Parametern (D1) |
| **Security Headers** | X-Content-Type-Options, X-Frame-Options, Referrer-Policy, COOP, HSTS, Content-Security-Policy: für `/api` per Hono-Middleware (`src/worker/app.js`), für die statischen Seiten per `public/_headers` |
| **Input-Validierung** | Server-seitige Prüfung der Eingaben (Typ, Länge, Format) |
| **Bestand-Sicherheit** | Zweiphasig: Bestandsabzug per `db.batch()` mit optimistischem Lock (`WHERE bestand >= ?`), Rückbuchung bei Konflikt; Race-Test in `tests/routes.test.js` |
| **Keine Standard-Zugangsdaten** | Der Seed legt keine Benutzerkonten an; Admins werden gezielt befördert (siehe [Admin-Zugang](#admin-zugang)) |

---

## Grenzen

Was der Code bewusst oder noch nicht leistet:

- **Bestellung nicht vollständig atomar.** D1 bietet keine interaktiven Transaktionen. Phase 1 (Bestandsabzug) wird bei einem Konflikt zurückgebucht. Phase 2 (Bestellung anlegen, danach Positionen speichern) läuft in zwei weiteren Schritten ohne Kompensation: Schlägt sie fehl, bleibt der Bestand reduziert und es kann eine Bestellung ohne Positionen entstehen.
- **Reservierungen sind weich.** Beim Hinzufügen zum Warenkorb zählen fremde Reservierungen mit; beim Bestellen prüft Phase 1 nur den tatsächlichen Bestand.
- **Rate-Limiting ist ein Näherungswert.** KV ist eventually consistent und `get` + `put` sind nicht atomar; parallele Anfragen können das Limit überschreiten. Erfolgreiche Versuche zählen mit.
- **Drittanbieter im Browser.** Produktbilder kommen von Händler-CDNs (flaconi, notino, parfumo), Schriften von Google Fonts. Der Browser der Besucher fragt diese Hosts direkt an; die CSP erlaubt genau diese Hosts.
- **CSP mit Ausnahmen.** `script-src-attr 'unsafe-inline'` (Inline-`onclick` in `index.html`) und `style-src 'unsafe-inline'`.
- **Keine echte Zahlung.** Die Zahlarten sind reine Oberfläche; eine Bestellung wird ohne Zahlung gespeichert.
- **Kein Passwort-Reset und keine Passwortänderung** über Oberfläche oder API.

---

## Installation & lokale Entwicklung

### Voraussetzungen

- **Node.js** ≥ 22 (Wrangler 4 setzt Node 22 voraus)
- **npm** ≥ 9
- Kein Cloudflare-Konto nötig für rein lokale Entwicklung — `wrangler dev` simuliert D1 und KV komplett lokal.

### Setup

```bash
# Repository klonen
git clone <repo-url>
cd AuraScent

# Abhängigkeiten installieren
npm install

# Lokales Secret anlegen (einmalig)
cp .dev.vars.example .dev.vars
# .dev.vars öffnen und SESSION_SECRET durch einen zufälligen Wert ersetzen:
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

# Lokale D1-Datenbank mit Schema + Seed-Daten befüllen
npm run db:migrate:local

# Dev-Server starten (Frontend + API zusammen, lokale D1/KV-Simulation)
npm run dev
```

Der Dev-Server startet auf `http://localhost:8788` (Ausgabe von `wrangler pages dev` beachten). Frontend (`public/`) und API (`functions/api/`) laufen unter derselben Origin, genau wie im Deployment.

### Tests

```bash
npm test
```

Läuft mit `vitest` + `@cloudflare/vitest-pool-workers` gegen echte (lokale) D1-/KV-Bindings — kein separater Server nötig. GitHub Actions (`.github/workflows/ci.yml`) führt bei Push und Pull Request auf `main` einen Syntax-Check und die Tests auf Node 22 und 24 aus.

---

## Deployment (Cloudflare)

Das Projekt läuft als **Cloudflare Pages**-Projekt mit **Pages Functions** (technisch Cloudflare Workers) für die API unter `/api/*`. Kein eigener Domain-Zukauf nötig — funktioniert direkt auf der von Cloudflare vergebenen `*.pages.dev`-Adresse.

### Einmaliges Setup

```bash
# 1. Wrangler CLI installieren und bei Cloudflare einloggen (öffnet Browser)
npm install -g wrangler
wrangler login

# 2. D1-Datenbank anlegen
wrangler d1 create aurascent-db
# → gibt eine database_id aus. Diese in wrangler.toml unter [[d1_databases]]
#   anstelle von "REPLACE_WITH_D1_DATABASE_ID" eintragen.

# 3. KV-Namespace für Sessions anlegen
wrangler kv namespace create SESSIONS
# → gibt eine id aus. Diese in wrangler.toml unter [[kv_namespaces]]
#   anstelle von "REPLACE_WITH_KV_NAMESPACE_ID" eintragen.

# 4. Schema + Seed-Daten (Katalog, keine Benutzerkonten) in die REMOTE D1-Datenbank laden
npm run db:migrate:remote

# 5. Session-Secret als Cloudflare-Secret hinterlegen (Wert selbst generieren)
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
wrangler pages secret put SESSION_SECRET --project-name=aurascent
# (beim ersten Aufruf ggf. vorher einmal "npm run deploy" ausführen, damit das
#  Pages-Projekt "aurascent" existiert, bevor ein Secret dafür gesetzt werden kann)
```

### Deployen

```bash
npm run deploy
```

Das baut nichts extra — `public/` wird 1:1 als statisches Frontend ausgeliefert, `functions/api/` läuft automatisch als Pages Function. Nach dem ersten Deploy zeigt die Konsole die `*.pages.dev`-URL an.

### Deploy per Git

Dieses GitHub-Repo ist mit Cloudflare Pages verbunden: Jeder Push löst einen Build aus; Pushes auf den Production-Branch (`main`) gehen live, andere Branches werden je nach Pages-Einstellung als Preview-Deployment veröffentlicht. Schema-Änderungen laufen nicht automatisch mit, sondern per `wrangler d1 execute aurascent-db --remote --file=migrations/<neue-datei>.sql`.

---

## Projektstruktur

```
AuraScent/
├── wrangler.toml                # Pages-Projekt-Config: D1-/KV-Bindings, compatibility_date
├── package.json                 # Abhängigkeiten und Scripts
├── vitest.config.js             # Testkonfiguration (vitest-pool-workers, D1/KV im Test)
│
├── functions/
│   └── api/[[route]].js         # Pages-Function-Einstieg – delegiert an die Hono-App
│
├── src/worker/
│   ├── app.js                   # Hono-App: Security-Header, Session, CSRF, Routen-Mount
│   ├── seed-data.js             # 10 Kategorien, 80 Parfüms (Quelle für Seed-SQL, keine Benutzerkonten)
│   ├── lib/
│   │   ├── db.js                 # D1-Query-Helper, Passwort-Helpers, Konstanten
│   │   ├── session.js            # KV-Session (signiertes Cookie, dirty-tracking)
│   │   ├── authMiddleware.js     # istEingeloggt, istAdmin
│   │   └── ratelimit.js          # KV-basiertes Login-Rate-Limiting
│   └── routes/
│       ├── auth.js               # Register, Login, Logout, Me
│       ├── categories.js         # Kategorien mit verschachtelten Daten
│       ├── cart.js               # Warenkorb CRUD (session-basiert, Reservierungen)
│       ├── orders.js             # Bestellung – zweiphasige D1-Batch-Transaktion
│       ├── user.js               # Bestellhistorie, Wishlist
│       └── admin.js              # Artikel/Konzentrationen/Varianten CRUD
│
├── migrations/
│   ├── 0001_init.sql            # D1-Schema
│   └── 0002_seed.sql            # Generiert aus src/worker/seed-data.js
├── scripts/
│   └── generate-seed-sql.mjs    # seed-data.js → migrations/0002_seed.sql
│
├── public/
│   ├── _headers                 # Security-Header und CSP für die statischen Seiten
│   ├── index.html               # SPA-Einstieg, alle UI-Strukturen
│   ├── css/
│   │   ├── base.css             # Reset, Custom Properties, Buttons
│   │   ├── header.css           # Navigation, Suche, Mobile Menu
│   │   ├── slideshow.css        # Carousel
│   │   ├── products.css         # Karten, Merge-Buy, Modal
│   │   ├── sections.css         # Video, Feature Cards, Accordion, Banner
│   │   ├── grid.css             # Filter-Overlay
│   │   ├── drawers.css          # Auth, Cart, Info, Admin, Checkout, Magazine
│   │   └── footer.css           # Footer
│   ├── js/
│   │   ├── jsconfig.json        # TypeScript-Checking (checkJs: true, ES2022+DOM)
│   │   ├── frontend.d.ts        # 30+ Interfaces für API-Typen & DOM-Augmentierungen
│   │   ├── main.js              # State, Helpers, Drag, Modal, Info, Suche, Nav
│   │   ├── shop.js              # Merge-Buy, Karten, Slider, Grid
│   │   ├── slideshow.js         # Carousel, Auto-Play, Swipe
│   │   ├── sections.js          # Homepage-Sektionen, Video, Accordion
│   │   ├── cart.js              # Warenkorb, Checkout
│   │   ├── auth.js              # Login, Register, Wishlist
│   │   ├── admin.js             # Admin CRUD, Detail-View
│   │   └── infoContent.js       # Statische Seiten (AGB, Datenschutz, Magazine)
│   ├── assets/
│   │   ├── font/                # Breul Grotesk (Webfont)
│   │   └── images/slideshow/    # Slideshow-Bilder
│   └── videos/                  # Promo-Videos
│
├── tests/
│   ├── db.test.js               # Schema-, Seed-, Passwort- und Konstantentests (12 Tests)
│   ├── routes.test.js           # Auth-, Kategorien-, Warenkorb- und Bestell-API-Tests (10 Tests)
│   └── helpers/                 # Migrations- und Request-Helper für die Tests
│
└── docs/screenshots/            # Screenshots des Admin-Panels (lokale Beispieldaten)
```

---

## Seed-Daten

`npm run db:migrate:local` bzw. `npm run db:migrate:remote` spielt diesen Katalog ein (ohne Benutzerkonten):

| Kategorie | Anzahl | Beispiele |
|-----------|--------|-----------|
| Bestseller | 9 | Sauvage, Bleu de Chanel, Aventus, Baccarat Rouge 540 |
| Süße Düfte | 8 | Tobacco Vanille, Hypnotic Poison, Cloud |
| Zitrisch & Fresh | 8 | Light Blue, CK One, Neroli Portofino |
| Orientalisch | 8 | Ombré Nomade, Oud Wood, Grand Soir |
| Holzig & Maskulin | 9 | Layton, Terre d'Hermès, Burberry Hero |
| Blumig & Feminin | 9 | Miss Dior, Flowerbomb, J'adore, Paradoxe |
| Aquatisch | 7 | Acqua di Giò Profondo, Cool Water, Eros |
| Würzig & Warm | 7 | Spicebomb, Naxos, By the Fireplace |
| Gourmand | 7 | Lost Cherry, Jazz Club, Scandal |
| Niche & Exklusiv | 8 | Santal 33, Hacivat, Pegasus |

Jeder Artikel enthält:
- Eine oder mehrere **Konzentrationen** (Eau de Toilette, Eau de Parfum, Parfum, Elixir, Extrait de Parfum) mit eigenen Beschreibungen und Bildern
- Eine oder mehrere **Größen** (25ml–250ml) mit individuellen Preisen
- **Duftpyramide**: Kopf-, Herz- und Basisnoten
- **Duftfamilie** und **Geschlecht**

---

## Admin-Zugang

Es gibt keinen öffentlichen Admin-Login und der Seed legt keine Benutzerkonten an. Einen Admin richtest du so ein:

1. Über die Seite ganz normal registrieren (die Passwort-Policy gilt).
2. Das Konto zur Admin-Rolle befördern:

```bash
# lokal
npx wrangler d1 execute aurascent-db --local --command "UPDATE users SET rolle='admin' WHERE email='du@example.com'"

# Cloudflare (braucht die echte database_id in wrangler.toml; alternativ in der D1-Konsole im Dashboard)
npx wrangler d1 execute aurascent-db --remote --command "UPDATE users SET rolle='admin' WHERE email='du@example.com'"
```

So sieht das Admin-Panel aus (lokale Beispieldaten):

![Admin-Panel: Artikel verwalten](docs/screenshots/admin-artikel.png)

![Admin-Panel: Bestellungen](docs/screenshots/admin-bestellungen.png)

---

## Klassendiagramm (Backend-Module)

```mermaid
classDiagram
    class Database {
        +hashPassword(pw) string
        +verifyPassword(pw, hash) bool
        +verfuegbarerBestand(DB, varianteId)
        +ML_OPTIONEN string[]
        +KONZENTRATIONEN string[]
    }

    class Session {
        +KV SESSIONS
        +get(key)
        +set(key, value)
        +regenerate()
        +destroy()
        +saveIfDirty()
    }

    class AuthMiddleware {
        +istEingeloggt(c, next)
        +istAdmin(c, next)
    }

    class AuthRoutes {
        +POST /register
        +POST /login
        +POST /logout
        +GET /me
        -rateLimitLogin() KV
    }

    class CategoriesRoutes {
        +GET /
    }

    class CartRoutes {
        +GET /
        +POST /
        +PATCH /
        +PUT /variante
        +DELETE /:variante_id
    }

    class OrdersRoutes {
        +POST /
    }

    class UserRoutes {
        +GET /bestellungen/meine
        +GET /wishlist
        +POST /wishlist
        +DELETE /wishlist/:id
    }

    class AdminRoutes {
        +CRUD /artikel
        +CRUD /konzentrationen
        +CRUD /varianten
        +GET /kategorien
        +GET /users
        +GET /bestellungen
    }

    Database <-- AuthRoutes : verwendet
    Database <-- CategoriesRoutes : verwendet
    Database <-- CartRoutes : verwendet
    Database <-- OrdersRoutes : verwendet
    Database <-- UserRoutes : verwendet
    Database <-- AdminRoutes : verwendet
    AuthMiddleware <-- UserRoutes : schützt
    AuthMiddleware <-- AdminRoutes : schützt
```

---

## State-Diagramm: Bestellprozess

```mermaid
stateDiagram-v2
    [*] --> Browsing
    Browsing --> ProduktGewählt: Klick auf Karte
    ProduktGewählt --> KonzGewählt: Konzentration wählen
    KonzGewählt --> GrößeGewählt: ml wählen
    GrößeGewählt --> ImWarenkorb: In den Warenkorb
    ImWarenkorb --> Browsing: Weiter shoppen
    ImWarenkorb --> Checkout: Zur Kasse
    Checkout --> Zahlung: Zahlungsart wählen
    Zahlung --> Bestätigung: Erfolgreich
    Zahlung --> Checkout: Fehler
    Bestätigung --> [*]
```
