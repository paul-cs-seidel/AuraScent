// ── Frontend Type Definitions ──────────────────────────────────
// Provides TypeScript-level type checking for all frontend JS via JSDoc.

// ── DOM Augmentations ──────────────────────────────────────────
// Vanilla JS commonly accesses .value/.style/.dataset without manual casts.
// These augmentations prevent false-positive TS2339 errors.
interface Element {
    style: CSSStyleDeclaration;
    dataset: DOMStringMap;
    value: string;
    closest(selectors: string): HTMLElement | null;
    offsetWidth: number;
    offsetHeight: number;
    offsetLeft: number;
    offsetTop: number;
}

interface EventTarget {
    id: string;
    closest(selectors: string): HTMLElement | null;
}

// ── API Response Types ─────────────────────────────────────────

/** Variante eines Artikels (Größe + Preis für eine Konzentration) */
interface Variante {
    id: number;
    konzentration_id: number;
    konzentration: string;
    ml: string;
    preis: number;
    bestand: number;
    bild_url: string | null;
}

/** Konzentrations-Details (Beschreibung, Noten, Bild) */
interface KonzDetail {
    id: number;
    beschreibung: string | null;
    kopfnoten: string | null;
    herznoten: string | null;
    basisnoten: string | null;
    bild_url: string | null;
}

/** Artikel innerhalb einer Kategorie (vom GET /api/kategorien Endpoint) */
interface Artikel {
    id: number;
    kategorie_id: number;
    name: string;
    marke: string;
    duftfamilie: string | null;
    geschlecht: string;
    beschreibung: string;
    kopfnoten: string;
    herznoten: string;
    basisnoten: string;
    bild_url: string | null;
    konzentrationen: string[];
    konz_details: Record<string, KonzDetail>;
    preis: number;
    varianten: Variante[];
    /** Runtime: per-konz image map set by renderPmHero */
    _bilderMap?: { url: string; konz: string | null }[];
    /** Runtime: currently displayed concentration in modal */
    _activeKonz?: string | null;
}

/** Kategorie (vom GET /api/kategorien Endpoint) */
interface Kategorie {
    id: number;
    name: string;
    slug: string;
    highlight_titel: string | null;
    highlight_text: string | null;
    highlight_farbe: string | null;
    artikel: Artikel[];
}

/** Geschwister-Variante (andere ml-Größen derselben Konzentration) */
interface Geschwister {
    id: number;
    ml: string;
}

/** Warenkorb-Artikel (vom GET /api/warenkorb Endpoint) */
interface WarenkorbItem {
    id: number;
    konzentration_id: number;
    ml: string;
    preis: number;
    bestand: number;
    konzentration: string;
    bild_url: string | null;
    artikel_bild_url: string | null;
    artikel_id: number;
    artikel_name: string;
    marke: string;
    menge: number;
    geschwister: Geschwister[];
}

/** User-Objekt (von GET /api/auth/me, POST login/register) */
interface User {
    id: number;
    name: string;
    email: string;
    rolle: 'user' | 'admin';
    erstellt_am: string;
}

/** Auth-Response (login/register) */
interface AuthResponse {
    erfolg: boolean;
    meldung?: string;
    user?: User;
}

/** Wishlist-Artikel (von GET /api/user/wishlist) */
interface WishlistItem {
    id: number;
    kategorie_id: number;
    name: string;
    marke: string;
    duftfamilie: string | null;
    geschlecht: string;
    bild_url: string | null;
    preis: number;
    konzentrationen: string[];
    varianten: Variante[];
}

/** Bestellungs-Artikel */
interface BestellungArtikel {
    id: number;
    bestellung_id: number;
    variante_id: number | null;
    artikel_name: string;
    konzentration: string | null;
    ml: string | null;
    preis: number;
    menge: number;
}

/** Bestellung (von GET /api/user/bestellungen/meine) */
interface Bestellung {
    id: number;
    user_id: number | null;
    datum: string;
    gesamt: number;
    artikel: BestellungArtikel[];
}

// ── Admin Types ────────────────────────────────────────────────

/** Admin-Artikel-Liste (von GET /api/admin/artikel) */
interface AdminArtikelRow {
    id: number;
    name: string;
    marke: string;
    kategorie_name: string;
    preis: number | null;
    varianten_count: number;
}

/** Admin-Variante innerhalb einer Konzentration */
interface AdminVariante {
    id: number;
    ml: string;
    preis: number;
    bestand: number;
}

/** Admin-Konzentration mit Varianten (von GET /api/admin/artikel/:id) */
interface AdminKonzentration {
    id: number;
    konzentration: string;
    beschreibung: string | null;
    kopfnoten: string | null;
    herznoten: string | null;
    basisnoten: string | null;
    bild_url: string | null;
    varianten: AdminVariante[];
}

/** Admin-Artikel-Detail (von GET /api/admin/artikel/:id) */
interface AdminArtikelDetail {
    id: number;
    name: string;
    marke: string;
    duftfamilie: string | null;
    geschlecht: string;
    kategorie_name: string;
    konzentrationen: AdminKonzentration[];
}

/** Admin-User (von GET /api/admin/users) */
interface AdminUser {
    id: number;
    name: string;
    email: string;
    rolle: string;
    erstellt_am: string;
}

/** Admin-Bestellung (von GET /api/admin/bestellungen) */
interface AdminBestellung {
    id: number;
    user_name: string | null;
    user_email: string | null;
    datum: string;
    gesamt: number;
    artikel: BestellungArtikel[];
}

/** Admin-Kategorie (von GET /api/admin/kategorien) */
interface AdminKategorie {
    id: number;
    name: string;
    slug: string;
}

// ── Internal State Types ───────────────────────────────────────

/** Merge-Buy-State pro Artikel */
interface MergeState {
    konzentration: string | null;
    ml: string | null;
    menge: number;
}

/** Slideshow-Daten */
interface SlideshowSlide {
    name: string;
    marke: string;
    beschreibung: string;
    kopf: string;
    herz: string;
    basis: string;
    bild: string;
    farbe: string;
}

/** Feature-Carousel-Karte (polymorphe Kartentypen) */
interface FeatureCard {
    eyebrow: string;
    title: string;
    bg: string;
    isTextOnly?: boolean;
    isVideo?: boolean;
    isProduct?: boolean;
    textContent?: string;
    videoSrc?: string;
    productHTML?: string;
    artikelId?: number;
    articleKey?: string;
}

/** Info-Seite (aus infoContent.js) */
interface InfoSeite {
    titel: string;
    inhalt: string;
    isArticle?: boolean;
}
