// ── GLOBALER STATE ─────────────────────────────────────────────
let alleKategorien    = [];
let currentUser       = null;
let wishlistIds       = new Set();
const karteState      = {};
const slideKarteState = {};
const modalKarteState = {};

// ── HELPERS ────────────────────────────────────────────────────
function escapeHtml(str) {
    if (str == null) return '';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function safeColor(c) {
    return /^#[0-9A-Fa-f]{6}$/.test(c) ? c : '#CCCCCC';
}

async function apiFetch(url, opts) {
    const r = await fetch(url, opts);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
}

function konzKurz(k) {
    const map = {
        'Eau de Cologne': 'EdC', 'Eau de Toilette': 'EdT',
        'Eau de Parfum': 'EdP', 'Parfum': 'Parfum',
        'Elixir': 'Elixir', 'Extrait': 'Extrait',
        'Extrait de Parfum': 'Extrait'
    };
    return map[k] || k;
}

function findeArtikel(itemId) {
    for (const kat of alleKategorien) {
        const a = kat.artikel.find(a => a.id === itemId);
        if (a) return a;
    }
    return null;
}

function findeSlideshowArtikel(name, marke) {
    for (const kat of alleKategorien) {
        const a = kat.artikel.find(a => a.name === name && a.marke === marke);
        if (a) return a;
    }
    return null;
}

// ── SVG ICONS ──────────────────────────────────────────────────
const ICON_CART = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1 1h2l2.4 7.4a1 1 0 00.96.6h6.28a1 1 0 00.96-.74l1.2-4.26H4"
          stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="6.5" cy="13.5" r="1" fill="currentColor"/>
    <circle cx="12.5" cy="13.5" r="1" fill="currentColor"/>
</svg>`;

const ICON_CHECK = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7l4 4 6-6" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const ICON_ARROW_LEFT = `<svg width="9" height="15" viewBox="0 0 9 15" fill="none">
    <path d="M8 1L1 7.5L8 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const ICON_ARROW_RIGHT = `<svg width="9" height="15" viewBox="0 0 9 15" fill="none">
    <path d="M1 1l7 6.5L1 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// ── INIT ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
    try {
        alleKategorien = await apiFetch('/api/kategorien');
    } catch (e) {
        console.error('Kategorien laden fehlgeschlagen:', e);
        alleKategorien = [];
    }
    renderNav();
    renderAlles();
    ladeWarenkorb();
    await ladeCurrentUser();
});

// ── NAV ────────────────────────────────────────────────────────
function renderNav() {
    const nav = document.getElementById('nav-links');
    const alle = document.createElement('a');
    alle.className   = 'nav-link nav-link-alle';
    alle.textContent = 'Alle Parfüms';
    alle.href        = '#';
    alle.onclick     = (e) => { e.preventDefault(); openGridAll(); };
    nav.appendChild(alle);
    alleKategorien.forEach(k => {
        const a = document.createElement('a');
        a.className   = 'nav-link';
        a.textContent = k.name;
        a.href        = '#';
        a.onclick     = (e) => { e.preventDefault(); openGridWithKategorie(k.name); };
        nav.appendChild(a);
    });
}

// ── SCROLL REVEAL (Apple-Style staggered) ────────────────────
const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting);
    visible.forEach((e, i) => {
        const el = e.target;
        const delay = i * 120;
        setTimeout(() => {
            el.style.transition = 'opacity 0.9s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)';
            el.style.opacity    = '1';
            el.style.transform  = 'translateY(0)';
        }, delay);
        observer.unobserve(el);

        // Slider-Track während der Animation sperren
        const track = el.querySelector('.slider-track');
        if (track) {
            track.style.overflowX = 'hidden';
            track.style.pointerEvents = 'none';
        }

        // Karten innerhalb der Sektion nacheinander einblenden
        const cards = el.querySelectorAll('.slider-track .produkt-karte, .slider-track .more-karte');
        cards.forEach((card, ci) => {
            setTimeout(() => {
                card.style.transition = 'opacity 0.7s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.7s cubic-bezier(0.25, 0.1, 0.25, 1)';
                card.style.opacity    = '1';
                card.style.transform  = 'translateY(0)';
            }, delay + 200 + ci * 100);
        });

        // Track nach letzter Karten-Animation wieder freigeben
        if (track) {
            const totalTime = delay + 200 + cards.length * 100 + 700;
            setTimeout(() => {
                track.style.overflowX = 'auto';
                track.style.pointerEvents = '';
            }, totalTime);
        }
    });
}, { threshold: 0.03 });

// ── GLOBALER CLICK: Merge-Popups schließen ────────────────────
document.addEventListener('click', (e) => {
    if (!e.target.closest('.merge-pill-wrap') && !e.target.closest('.merge-popup')) {
        document.querySelectorAll('.merge-popup').forEach(p => p.classList.add('hidden'));
    }
    // Suche schließen bei Klick außerhalb
    if (!e.target.closest('#search-dropdown') && !e.target.closest('#search-btn')) {
        schliesseSearch();
    }
});

// ── PRODUKT MODAL ─────────────────────────────────────────────
let aktuellesModalArtikelId = null;
let pmGridFilter = 'alle';

function openProduktModal(artikelId) {
    const artikel = findeArtikel(artikelId);
    if (!artikel) return;

    const modal = document.getElementById('produkt-modal');
    const isOpen = !modal.classList.contains('hidden');

    aktuellesModalArtikelId = artikelId;
    renderPmHero(artikel);

    if (isOpen) {
        document.getElementById('pm-scroll').scrollTo({ top: 0, behavior: 'smooth' });
        if (modal.classList.contains('pm-full')) pmPopulateGrid();
    } else {
        document.getElementById('pm-grid-section').classList.add('hidden');
        modal.classList.remove('hidden', 'pm-full');
        modal.classList.add('pm-peek');
        document.getElementById('pm-backdrop').classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        const inner = document.getElementById('pm-inner');
        inner.style.transition = 'none';
        inner.style.transform  = 'translateY(100%)';
        inner.getBoundingClientRect();
        inner.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1)';
        inner.style.transform  = 'translateY(0)';
    }
}

function renderPmHero(artikel) {
    const bilder = [];
    if (artikel.bild_url) bilder.push(artikel.bild_url);
    (artikel.varianten || []).forEach(v => {
        if (v.bild_url && !bilder.includes(v.bild_url)) bilder.push(v.bild_url);
    });

    const details = [
        { label: 'Geschlecht',  val: artikel.geschlecht },
        { label: 'Duftfamilie', val: artikel.duftfamilie },
        { label: 'Kopfnoten',  val: artikel.kopfnoten },
        { label: 'Herznoten',  val: artikel.herznoten },
        { label: 'Basisnoten', val: artikel.basisnoten }
    ].filter(d => d.val);

    document.getElementById('pm-bar-title').textContent = artikel.name;

    modalKarteState[artikel.id] = { konzentration: null, ml: null, menge: 1 };
    const mergeKonzOpts = (artikel.konzentrationen || []).map(k => `
        <button class="merge-groesse-opt" onclick="modalWaehleKonzentration(${artikel.id},'${escapeHtml(k)}')">${escapeHtml(konzKurz(k))}</button>
    `).join('');

    const kats = alleKategorien.filter(k => k.artikel.some(a => a.id === artikel.id)).map(k => k.name);

    document.getElementById('pm-hero').innerHTML = `
        <div class="pm-hero-img">
            <div class="pm-hero-img-main" id="pm-bild-main">
                ${bilder[0]
                    ? `<img src="${escapeHtml(bilder[0])}" alt="${escapeHtml(artikel.name)}">`
                    : `<span class="pm-placeholder">${escapeHtml(artikel.name)}</span>`}
            </div>
            ${bilder.length > 1 ? `
                <div class="pm-hero-thumbs" id="pm-thumbs">
                    ${bilder.map((url, i) => `
                        <div class="pm-thumb ${i === 0 ? 'active' : ''}" onclick="pmWechselBild(${i})">
                            <img src="${escapeHtml(url)}" alt="Bild ${i + 1}">
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
        <div class="pm-hero-info">
            <p class="pm-hero-marke">${escapeHtml(artikel.marke || '')}</p>
            <h2 class="pm-hero-name">${escapeHtml(artikel.name)}</h2>
            ${kats.length ? `<p class="pm-hero-kats">${kats.map(k => escapeHtml(k)).join(' · ')}</p>` : ''}
            <p class="pm-hero-desc">${escapeHtml(artikel.beschreibung || '')}</p>
            ${details.length ? `
                <div class="pm-hero-details">
                    ${details.map(d => `
                        <div class="pm-detail-row">
                            <span class="pm-detail-label">${escapeHtml(d.label)}</span>
                            <span class="pm-detail-value">${escapeHtml(d.val)}</span>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            <div class="pm-hero-preis">ab € ${artikel.preis.toFixed(2)}</div>
            <div class="pm-hero-buy">
                <div class="merge-wrap" id="m-merge-${artikel.id}">
                    <div class="merge-collapsed" id="m-merge-collapsed-${artikel.id}">
                        <button class="merge-kaufen-btn" onclick="modalExpand(${artikel.id})">Kaufen</button>
                    </div>
                    <div class="merge-expanded hidden" id="m-merge-expanded-${artikel.id}">
                        <div class="merge-pills">
                            <div class="merge-pill-wrap" id="m-pill-konz-${artikel.id}">
                                <button class="merge-pill" onclick="modalTogglePopup('konz',${artikel.id})">
                                    <span class="merge-pill-label" id="m-pill-konz-label-${artikel.id}">Konz.</span>
                                </button>
                                <div class="merge-popup hidden" id="m-popup-konz-${artikel.id}">${mergeKonzOpts}</div>
                            </div>
                            <div class="merge-pill-wrap" id="m-pill-ml-${artikel.id}">
                                <button class="merge-pill" onclick="modalTogglePopup('ml',${artikel.id})">
                                    <span class="merge-pill-label" id="m-pill-ml-label-${artikel.id}">ml</span>
                                </button>
                                <div class="merge-popup hidden" id="m-popup-ml-${artikel.id}"></div>
                            </div>
                            <div class="merge-pill-wrap" id="m-pill-menge-${artikel.id}">
                                <div class="merge-pill merge-pill-menge">
                                    <button class="menge-minus" onclick="modalAenderMenge(${artikel.id},-1)">−</button>
                                    <span class="merge-pill-label" id="m-pill-menge-label-${artikel.id}">1</span>
                                    <button class="menge-plus" onclick="modalAenderMenge(${artikel.id},+1)">+</button>
                                </div>
                            </div>
                            <button class="merge-cart-btn merge-cart-btn-disabled" id="m-merge-cart-btn-${artikel.id}"
                                    onclick="modalKaufen(${artikel.id})">${ICON_CART}</button>
                        </div>
                        <button class="merge-close-btn" onclick="modalCollapse(${artikel.id})">✕</button>
                    </div>
                </div>
                <button class="herz-btn ${wishlistIds.has(artikel.id) ? 'herz-aktiv' : ''}"
                    data-id="${artikel.id}"
                    onclick="wishlistToggle(event,${artikel.id})"
                    title="Zur Wunschliste">
                    ${herzSVG(wishlistIds.has(artikel.id))}
                </button>
            </div>
        </div>
    `;
}

function closeProduktModal() {
    const modal    = document.getElementById('produkt-modal');
    const inner    = document.getElementById('pm-inner');
    const backdrop = document.getElementById('pm-backdrop');

    inner.style.transition    = 'transform 0.3s var(--ease)';
    inner.style.transform     = 'translateY(100%)';
    backdrop.style.transition = 'opacity 0.3s ease';
    backdrop.style.opacity    = '0';

    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('pm-peek', 'pm-full');
        backdrop.classList.add('hidden');
        backdrop.style.opacity    = '';
        backdrop.style.transition = '';
        inner.style.transition    = '';
        inner.style.transform     = '';
        document.getElementById('pm-grid').innerHTML = '';
        document.body.style.overflow = '';
        aktuellesModalArtikelId = null;
    }, 300);
}

function pmExpandFull() {
    const modal = document.getElementById('produkt-modal');
    if (modal.classList.contains('pm-full')) return;
    const inner = document.getElementById('pm-inner');
    inner.style.transition = 'height 0.4s var(--ease), border-radius 0.3s var(--ease)';
    modal.classList.remove('pm-peek');
    modal.classList.add('pm-full');
    document.getElementById('pm-grid-section').classList.remove('hidden');
    pmPopulateGrid();
}

function pmToPeek() {
    const modal = document.getElementById('produkt-modal');
    const inner = document.getElementById('pm-inner');
    inner.style.transition = 'height 0.4s var(--ease), border-radius 0.3s var(--ease)';
    modal.classList.remove('pm-full');
    modal.classList.add('pm-peek');
    document.getElementById('pm-grid-section').classList.add('hidden');
    document.getElementById('pm-grid').innerHTML = '';
    document.getElementById('pm-scroll').scrollTo({ top: 0 });
}

function pmPopulateGrid() {
    const catsEl  = document.getElementById('pm-grid-cats');
    const catNames = alleKategorien.map(k => k.name);
    catsEl.innerHTML = `
        <button class="filter-pill ${pmGridFilter === 'alle' ? 'active' : ''}" onclick="pmFilterKat('alle',this)">Alle</button>
        ${catNames.map(n => `
            <button class="filter-pill ${pmGridFilter === n ? 'active' : ''}" onclick="pmFilterKat('${escapeHtml(n)}',this)">${escapeHtml(n)}</button>
        `).join('')}
    `;

    let items;
    if (pmGridFilter === 'alle') {
        items = alleKategorien.flatMap(k => k.artikel.map(a => ({ ...a, _katSlug: k.slug })));
    } else {
        const kat = alleKategorien.find(k => k.name === pmGridFilter);
        items = kat ? kat.artikel.map(a => ({ ...a, _katSlug: kat.slug })) : [];
    }

    const seen = new Set();
    items = items.filter(a => { if (seen.has(a.id)) return false; seen.add(a.id); return true; });

    const current = items.find(a => a.id === aktuellesModalArtikelId);
    const rest    = items.filter(a => a.id !== aktuellesModalArtikelId);
    rest.sort((a, b) => a.name.localeCompare(b.name, 'de'));
    items = current ? [current, ...rest] : rest;

    const grid = document.getElementById('pm-grid');
    grid.innerHTML = '';
    items.forEach(a => grid.appendChild(erstelleKarte(a, a._katSlug)));
}

function pmFilterKat(kat, btn) {
    pmGridFilter = kat;
    const container = document.getElementById('pm-grid-cats');
    container.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    if (btn) btn.classList.add('active');
    pmPopulateGrid();
}

function pmWechselBild(index) {
    if (!aktuellesModalArtikelId) return;
    const artikel = findeArtikel(aktuellesModalArtikelId);
    if (!artikel) return;
    const bilder = [];
    if (artikel.bild_url) bilder.push(artikel.bild_url);
    (artikel.varianten || []).forEach(v => {
        if (v.bild_url && !bilder.includes(v.bild_url)) bilder.push(v.bild_url);
    });
    if (!bilder[index]) return;
    document.getElementById('pm-bild-main').innerHTML = `<img src="${escapeHtml(bilder[index])}" alt="${escapeHtml(artikel.name)}">`;
    document.querySelectorAll('#pm-thumbs .pm-thumb').forEach((t, i) => t.classList.toggle('active', i === index));
}

function updateModalBild(itemId, konzentration) {
    const artikel = findeArtikel(itemId);
    if (!artikel) return;
    const variantBild = artikel.varianten.find(v => v.konzentration === konzentration && v.bild_url);
    if (variantBild) {
        const el = document.getElementById('pm-bild-main');
        if (el) el.innerHTML = `<img src="${escapeHtml(variantBild.bild_url)}" alt="${escapeHtml(artikel.name)}">`;
    }
}

// Drag-Handle
document.addEventListener('DOMContentLoaded', () => {
    const handle = document.getElementById('pm-drag-handle');
    if (!handle) return;

    let startY = 0, currentY = 0, isDragging = false, baseHeight = 0;

    handle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.modal-bar-close')) return;
        isDragging = true;
        startY = e.clientY;
        currentY = 0;
        const inner = document.getElementById('pm-inner');
        baseHeight = inner.getBoundingClientRect().height;
        handle.setPointerCapture(e.pointerId);
        inner.style.transition = 'none';
        inner.style.height = baseHeight + 'px';
        e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const delta = e.clientY - startY;
        currentY = delta;
        const inner    = document.getElementById('pm-inner');
        const backdrop = document.getElementById('pm-backdrop');
        if (delta > 0) {
            // Dragging down — slide container down, stays anchored at bottom
            inner.style.transform = `translateY(${delta}px)`;
            inner.style.height = baseHeight + 'px';
            backdrop.style.opacity = String(Math.max(0, 1 - delta / 300));
        } else {
            // Dragging up — grow height (rubber-band), container stays at bottom edge
            const rubber = Math.abs(delta) * 0.3;
            inner.style.transform = 'translateY(0)';
            inner.style.height = (baseHeight + rubber) + 'px';
        }
    });

    handle.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        const inner    = document.getElementById('pm-inner');
        const modal    = document.getElementById('produkt-modal');
        const backdrop = document.getElementById('pm-backdrop');

        inner.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1), height 0.5s cubic-bezier(.22,1,.36,1), border-radius 0.4s var(--ease)';
        backdrop.style.transition = 'opacity 0.3s ease';
        backdrop.style.opacity = '';

        if (currentY > 100) {
            inner.style.height = baseHeight + 'px';
            closeProduktModal();
        } else if (currentY < -60 && modal.classList.contains('pm-peek')) {
            // Snap to full — clear inline height, let CSS class take over
            inner.style.height = '';
            inner.style.transform = 'translateY(0)';
            pmExpandFull();
        } else {
            // Bounce back to base height
            inner.style.height = baseHeight + 'px';
            inner.style.transform = 'translateY(0)';
            // Clean up inline height after animation
            setTimeout(() => { inner.style.height = ''; }, 500);
        }
    });

    handle.addEventListener('pointercancel', () => {
        isDragging = false;
        const inner = document.getElementById('pm-inner');
        inner.style.transition = 'transform 0.3s var(--ease), height 0.3s var(--ease)';
        inner.style.transform  = 'translateY(0)';
        inner.style.height = '';
        document.getElementById('pm-backdrop').style.opacity = '';
    });
});

// Backdrop-Klick schließt Modal
document.addEventListener('click', (e) => {
    if (e.target.id === 'pm-backdrop') closeProduktModal();
});

// Escape schließt Modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aktuellesModalArtikelId) {
        const modal = document.getElementById('produkt-modal');
        if (modal.classList.contains('pm-full')) {
            pmToPeek();
        } else {
            closeProduktModal();
        }
    }
});

// ── WARENKORB DRAG ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const cartHandle = document.getElementById('cart-drag-handle');
    if (!cartHandle) return;

    let startX = 0, deltaX = 0, dragging = false, baseW = 0;

    cartHandle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.modal-bar-close, .drawer-close')) return;
        dragging = true;
        startX = e.clientX;
        deltaX = 0;
        const drawer = document.getElementById('cart-drawer');
        baseW = drawer.getBoundingClientRect().width;
        cartHandle.setPointerCapture(e.pointerId);
        drawer.style.transition = 'none';
        drawer.style.width = baseW + 'px';
        e.preventDefault();
    });

    cartHandle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        deltaX = e.clientX - startX;
        const drawer   = document.getElementById('cart-drawer');
        const backdrop = document.getElementById('cart-backdrop');
        if (deltaX > 0) {
            // Dragging right — slide away, stays at right edge
            drawer.style.transform = `translateX(${deltaX}px)`;
            drawer.style.width = baseW + 'px';
            backdrop.style.opacity = String(Math.max(0, 1 - deltaX / 300));
        } else {
            // Dragging left — rubber-band width growth
            const rubber = Math.abs(deltaX) * 0.25;
            drawer.style.transform = 'translateX(0)';
            drawer.style.width = (baseW + rubber) + 'px';
        }
    });

    cartHandle.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const drawer   = document.getElementById('cart-drawer');
        const backdrop = document.getElementById('cart-backdrop');
        drawer.style.transition   = 'transform 0.5s cubic-bezier(.22,1,.36,1), width 0.5s cubic-bezier(.22,1,.36,1)';
        backdrop.style.transition = 'opacity 0.3s ease';
        backdrop.style.opacity    = '';

        if (deltaX > 100) {
            drawer.style.width = baseW + 'px';
            drawer.style.transform = 'translateX(100%)';
            setTimeout(() => {
                drawer.classList.replace('cart-open', 'cart-closed');
                backdrop.classList.add('hidden');
                drawer.style.transition = '';
                drawer.style.transform  = '';
                drawer.style.width      = '';
                document.body.style.overflow = '';
            }, 350);
        } else {
            // Bounce back
            drawer.style.width = baseW + 'px';
            drawer.style.transform = 'translateX(0)';
            setTimeout(() => { drawer.style.width = ''; }, 500);
        }
    });

    cartHandle.addEventListener('pointercancel', () => {
        dragging = false;
        const drawer = document.getElementById('cart-drawer');
        drawer.style.transition = 'transform 0.3s var(--ease), width 0.3s var(--ease)';
        drawer.style.transform  = 'translateX(0)';
        drawer.style.width      = '';
        document.getElementById('cart-backdrop').style.opacity = '';
    });
});

// ── GRID OVERLAY DRAG ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const gridHandle = document.getElementById('grid-drag-handle');
    if (!gridHandle) return;

    let startY = 0, deltaY = 0, dragging = false, baseH = 0;

    gridHandle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.modal-bar-close')) return;
        dragging = true;
        startY = e.clientY;
        deltaY = 0;
        const inner = document.getElementById('grid-overlay-inner');
        baseH = inner.getBoundingClientRect().height;
        gridHandle.setPointerCapture(e.pointerId);
        inner.style.transition = 'none';
        inner.style.height = baseH + 'px';
        e.preventDefault();
    });

    gridHandle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        deltaY = e.clientY - startY;
        const inner   = document.getElementById('grid-overlay-inner');
        const overlay = document.getElementById('grid-overlay');
        if (deltaY > 0) {
            inner.style.transform = `translateY(${deltaY}px)`;
            inner.style.height = baseH + 'px';
            overlay.style.background = `rgba(0,0,0,${Math.max(0, 0.45 - deltaY / 600)})`;
        } else {
            const rubber = Math.abs(deltaY) * 0.25;
            inner.style.transform = 'translateY(0)';
            inner.style.height = (baseH + rubber) + 'px';
        }
    });

    gridHandle.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const inner   = document.getElementById('grid-overlay-inner');
        const overlay = document.getElementById('grid-overlay');
        inner.style.transition   = 'transform 0.5s cubic-bezier(.22,1,.36,1), height 0.5s cubic-bezier(.22,1,.36,1)';
        overlay.style.transition = 'background 0.3s ease';
        overlay.style.background = '';

        if (deltaY > 120) {
            inner.style.height = baseH + 'px';
            inner.style.transform = 'translateY(100%)';
            setTimeout(() => {
                closeGrid();
                inner.style.transition   = '';
                inner.style.transform    = '';
                inner.style.height       = '';
                overlay.style.transition = '';
            }, 400);
        } else {
            // Bounce back
            inner.style.height = baseH + 'px';
            inner.style.transform = 'translateY(0)';
            setTimeout(() => { inner.style.height = ''; }, 500);
        }
    });

    gridHandle.addEventListener('pointercancel', () => {
        dragging = false;
        const inner = document.getElementById('grid-overlay-inner');
        inner.style.transition = 'transform 0.3s var(--ease), height 0.3s var(--ease)';
        inner.style.transform  = 'translateY(0)';
        inner.style.height = '';
        document.getElementById('grid-overlay').style.background = '';
    });
});

// ── PARFUM-SUCHE ──────────────────────────────────────────────
function toggleSearch() {
    const dropdown = document.getElementById('search-dropdown');
    const btn      = document.getElementById('search-btn');
    const input    = document.getElementById('search-input');
    if (dropdown.classList.contains('hidden')) {
        dropdown.classList.remove('hidden');
        btn.classList.add('search-btn-active');
        input.value = '';
        document.getElementById('search-results').innerHTML = '';
        setTimeout(() => input.focus(), 50);
    } else {
        schliesseSearch();
    }
}

function schliesseSearch() {
    const dropdown = document.getElementById('search-dropdown');
    const btn      = document.getElementById('search-btn');
    if (!dropdown.classList.contains('hidden')) {
        dropdown.classList.add('hidden');
        btn.classList.remove('search-btn-active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('search-input');
    if (!input) return;
    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        const container = document.getElementById('search-results');
        if (q.length < 1) { container.innerHTML = ''; return; }

        const treffer = [];
        const seen = new Set();
        for (const kat of alleKategorien) {
            for (const a of kat.artikel) {
                if (seen.has(a.id)) continue;
                const haystack = `${a.name} ${a.marke} ${a.beschreibung || ''}`.toLowerCase();
                if (haystack.includes(q)) { treffer.push(a); seen.add(a.id); }
                if (treffer.length >= 20) break;
            }
            if (treffer.length >= 20) break;
        }

        if (treffer.length === 0) {
            container.innerHTML = '<div class="search-no-results">Kein Parfum gefunden</div>';
            return;
        }

        container.innerHTML = treffer.map(a => `
            <div class="search-result-item" onclick="sucheNavigiere(${a.id})">
                ${a.bild_url
                    ? `<img class="search-result-img" src="${escapeHtml(a.bild_url)}" alt="${escapeHtml(a.name)}" loading="lazy" onerror="this.outerHTML='<span class=\\'search-result-placeholder\\'>${escapeHtml(a.name).charAt(0)}</span>'">`
                    : `<span class="search-result-placeholder">${escapeHtml(a.name).charAt(0)}</span>`}
                <div class="search-result-info">
                    <div class="search-result-name">${escapeHtml(a.name)}</div>
                    <div class="search-result-marke">${escapeHtml(a.marke || '')}</div>
                </div>
                <div class="search-result-preis">ab € ${a.preis.toFixed(2)}</div>
            </div>
        `).join('');
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') schliesseSearch();
    });
});

function sucheNavigiere(artikelId) {
    schliesseSearch();
    openProduktModal(artikelId);
}