// @ts-check
/// <reference path="frontend.d.ts" />

// ── GLOBALER STATE ─────────────────────────────────────────────
/** @type {Kategorie[]} */
let alleKategorien    = [];
/** @type {User | null} */
let currentUser       = null;
/** @type {Set<number>} */
let wishlistIds       = new Set();
/** @type {Record<number, MergeState>} */
const modalKarteState = {};
/** @type {string | null} */
let _csrfToken        = null;
/** @type {string[]} */
const ML_SIZES        = ['30ml','50ml','75ml','100ml','150ml','200ml'];

// ── SCROLL LOCK (iOS-safe) ─────────────────────────────────────
let _scrollLockCount = 0;
function lockScroll() {
    if (_scrollLockCount++ === 0) {
        const scrollY = window.scrollY;
        document.body.classList.add('no-scroll');
        document.body.style.top = `-${scrollY}px`;
        document.body.dataset.scrollY = String(scrollY);
    }
}
function unlockScroll() {
    if (_scrollLockCount > 0) _scrollLockCount--;
    if (_scrollLockCount === 0) {
        const scrollY = parseInt(document.body.dataset.scrollY || '0', 10);
        document.body.classList.remove('no-scroll');
        document.body.style.top = '';
        // instant scroll restore – bypass smooth scrolling
        const html = document.documentElement;
        const prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, scrollY);
        html.style.scrollBehavior = prev;
    }
}

// ── PANEL UTILITIES ────────────────────────────────────────────
/** Offene Sheets (auch während des Ausblendens); jedes hält genau eine Scroll-Sperre
 *  @type {Set<string>} */
const _openSheets = new Set();
/** @type {Record<string, number>} */
const _hideTimers = {};

function showSheet(innerId, backdropId, transition) {
    const inner = document.getElementById(innerId);
    if (!inner) return;
    const bd = backdropId ? document.getElementById(backdropId) : null;
    if (bd) { bd.classList.remove('hidden'); bd.style.opacity = ''; }
    clearTimeout(_hideTimers[innerId]);
    if (_openSheets.has(innerId)) {
        inner.style.transform = 'translateY(0)';
        return;
    }
    _openSheets.add(innerId);
    lockScroll();
    inner.style.transition = 'none';
    inner.style.transform = 'translateY(100%)';
    inner.getBoundingClientRect();
    inner.style.transition = transition || 'transform 0.5s cubic-bezier(.22,1,.36,1)';
    inner.style.transform = 'translateY(0)';
}

function hideSheet(innerId, backdropId, opts = {}) {
    const inner = document.getElementById(innerId);
    if (!inner) return;
    const ms = opts.duration || 300;
    inner.style.transition = `transform ${ms / 1000}s var(--ease)`;
    inner.style.transform = 'translateY(100%)';
    if (backdropId) {
        const bd = document.getElementById(backdropId);
        if (bd) { bd.style.transition = `opacity ${ms / 1000}s ease`; bd.style.opacity = '0'; }
    }
    clearTimeout(_hideTimers[innerId]);
    _hideTimers[innerId] = setTimeout(() => {
        if (!_openSheets.delete(innerId)) return;
        if (backdropId) {
            const bd = document.getElementById(backdropId);
            if (bd) { bd.classList.add('hidden'); bd.style.opacity = ''; bd.style.transition = ''; }
        }
        inner.style.transition = '';
        inner.style.transform = '';
        inner.style.height = '';
        unlockScroll();
        if (opts.onHidden) opts.onHidden();
    }, ms);
}

function toggleDrawer(drawerId, backdropId, openCls, closedCls, opts = {}) {
    const drawer = document.getElementById(drawerId);
    if (!drawer) return;
    if (drawer.classList.contains(openCls)) {
        closeDrawer(drawerId, backdropId, openCls, closedCls, opts.animate);
    } else {
        drawer.classList.replace(closedCls, openCls);
        document.getElementById(backdropId)?.classList.remove('hidden');
        lockScroll();
        if (opts.onOpen) opts.onOpen();
    }
}

function closeDrawer(drawerId, backdropId, openCls, closedCls, animate) {
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById(backdropId);
    if (!drawer) return;
    if (animate) {
        drawer.style.transition = 'transform 0.35s var(--ease)';
        drawer.style.transform = 'translateX(100%)';
        if (backdrop) { backdrop.style.transition = 'opacity 0.3s ease'; backdrop.style.opacity = '0'; }
        setTimeout(() => {
            drawer.classList.replace(openCls, closedCls);
            if (backdrop) { backdrop.classList.add('hidden'); backdrop.style.opacity = ''; backdrop.style.transition = ''; }
            drawer.style.transition = '';
            drawer.style.transform = '';
            unlockScroll();
        }, 350);
    } else {
        drawer.classList.replace(openCls, closedCls);
        if (backdrop) backdrop.classList.add('hidden');
        unlockScroll();
    }
}

// ── HELPERS ────────────────────────────────────────────────────
/** @param {string | null | undefined} str @returns {string} */
function escapeHtml(str) {
    if (str == null) return '';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/** @param {string} c @returns {string} */
function safeColor(c) {
    return /^#[0-9A-Fa-f]{6}$/.test(c) ? c : '#CCCCCC';
}

async function fetchCsrfToken() {
    try {
        const res = await fetch('/api/csrf-token');
        const data = await res.json();
        _csrfToken = data.token;
    } catch (e) {
        console.error('CSRF-Token laden fehlgeschlagen:', e);
    }
}

/**
 * @param {string} url
 * @param {RequestInit} [opts]
 * @returns {Promise<any>}
 */
async function apiFetch(url, opts = {}) {
    // Automatisch CSRF-Token für zustandsverändernde Requests setzen
    const method = (opts.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD' && _csrfToken) {
        opts.headers = { ...opts.headers, 'X-CSRF-Token': _csrfToken };
    }
    const r = await fetch(url, opts);
    if (!r.ok) {
        const body = await r.json().catch(() => ({}));
        const err = /** @type {Error & {status: number, body: any}} */ (new Error(body.meldung || body.fehler || `HTTP ${r.status}`));
        err.status = r.status;
        err.body = body;
        throw err;
    }
    return r.json();
}

// ── CUSTOM DIALOG ──────────────────────────────────────────────
/** @type {((value: boolean) => void) | null} */
let _dialogResolve = null;

/**
 * Zeigt ein Alert-Modal (Ersatz für window.alert).
 * @param {string} message
 * @param {{ title?: string, type?: 'info'|'warn' }} [opts]
 * @returns {Promise<void>}
 */
function showAlert(message, opts = {}) {
    return new Promise(resolve => {
        const type = opts.type || 'info';
        const iconEl = document.getElementById('dialog-icon');
        iconEl.className = 'dialog-icon ' + (type === 'warn' ? 'dialog-icon-warn' : 'dialog-icon-info');
        iconEl.textContent = type === 'warn' ? '!' : 'i';

        document.getElementById('dialog-title').textContent = opts.title || (type === 'warn' ? 'Fehler' : 'Hinweis');
        document.getElementById('dialog-message').textContent = message;
        document.getElementById('dialog-actions').innerHTML =
            '<button class="dialog-btn dialog-btn-primary" id="dialog-ok">OK</button>';

        _dialogOpen();
        _dialogResolve = () => { _dialogClose(); resolve(); };
        document.getElementById('dialog-ok').onclick = () => _dialogResolve?.(true);
    });
}

/**
 * Zeigt ein Confirm-Modal (Ersatz für window.confirm).
 * @param {string} message
 * @param {{ title?: string, confirmText?: string, cancelText?: string, danger?: boolean }} [opts]
 * @returns {Promise<boolean>}
 */
function showConfirm(message, opts = {}) {
    return new Promise(resolve => {
        const iconEl = document.getElementById('dialog-icon');
        iconEl.className = 'dialog-icon dialog-icon-confirm';
        iconEl.textContent = '?';

        document.getElementById('dialog-title').textContent = opts.title || 'Bestätigung';
        document.getElementById('dialog-message').textContent = message;

        const btnClass = opts.danger ? 'dialog-btn-danger' : 'dialog-btn-primary';
        document.getElementById('dialog-actions').innerHTML = `
            <button class="dialog-btn dialog-btn-cancel" id="dialog-cancel">${escapeHtml(opts.cancelText || 'Abbrechen')}</button>
            <button class="dialog-btn ${btnClass}" id="dialog-ok">${escapeHtml(opts.confirmText || 'Bestätigen')}</button>
        `;

        _dialogOpen();
        _dialogResolve = (val) => { _dialogClose(); resolve(val); };
        document.getElementById('dialog-ok').onclick = () => _dialogResolve?.(true);
        document.getElementById('dialog-cancel').onclick = () => _dialogResolve?.(false);
        document.getElementById('dialog-backdrop').onclick = () => _dialogResolve?.(false);
    });
}

function _dialogOpen() {
    const backdrop = document.getElementById('dialog-backdrop');
    const modal = document.getElementById('dialog-modal');
    backdrop.classList.remove('hidden');
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        backdrop.classList.add('visible');
        modal.classList.add('visible');
    });
}

function _dialogClose() {
    const backdrop = document.getElementById('dialog-backdrop');
    const modal = document.getElementById('dialog-modal');
    backdrop.classList.remove('visible');
    modal.classList.remove('visible');
    backdrop.onclick = null;
    _dialogResolve = null;
    setTimeout(() => {
        backdrop.classList.add('hidden');
        modal.classList.add('hidden');
    }, 300);
}

/** @param {string} k @returns {string} */
function konzKurz(k) {
    const map = {
        'Eau de Cologne': 'EdC', 'Eau de Toilette': 'EdT',
        'Eau de Parfum': 'EdP', 'Parfum': 'Parfum',
        'Elixir': 'Elixir', 'Extrait': 'Extrait',
        'Extrait de Parfum': 'Extrait'
    };
    return map[k] || k;
}

/** @param {number} itemId @returns {Artikel | null} */
function findeArtikel(itemId) {
    for (const kat of alleKategorien) {
        const a = kat.artikel.find(a => a.id === itemId);
        if (a) return a;
    }
    return null;
}

/**
 * @param {string} name
 * @param {string} marke
 * @returns {Artikel | null}
 */
function findeSlideshowArtikel(name, marke) {
    for (const kat of alleKategorien) {
        const a = kat.artikel.find(a => a.name === name && a.marke === marke);
        if (a) return a;
    }
    return null;
}

// ── DRAG HELPERS ───────────────────────────────────────────────
function setupVerticalDrag(handleId, innerId, overlayId, opts = {}) {
    const handle = document.getElementById(handleId);
    if (!handle) return;
    const { closeThreshold = 100, onClose, expandThreshold, onExpand, isOverlayBg,
            upTransition = 'transform 0.5s cubic-bezier(.22,1,.36,1), height 0.5s cubic-bezier(.22,1,.36,1)' } = opts;
    let startY = 0, dy = 0, dragging = false, baseH = 0;

    handle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.modal-bar-close')) return;
        dragging = true; startY = e.clientY; dy = 0;
        const inner = document.getElementById(innerId);
        baseH = inner.getBoundingClientRect().height;
        handle.setPointerCapture(e.pointerId);
        inner.style.transition = 'none';
        inner.style.height = baseH + 'px';
        e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dy = e.clientY - startY;
        const inner = document.getElementById(innerId);
        const overlay = document.getElementById(overlayId);
        if (dy > 0) {
            inner.style.transform = `translateY(${dy}px)`;
            inner.style.height = baseH + 'px';
            if (overlay) {
                if (isOverlayBg) overlay.style.background = `rgba(0,0,0,${Math.max(0, 0.45 - dy / 600)})`;
                else overlay.style.opacity = String(Math.max(0, 1 - dy / 300));
            }
        } else {
            inner.style.transform = 'translateY(0)';
            inner.style.height = (baseH + Math.abs(dy) * 0.3) + 'px';
        }
    });

    handle.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const inner = document.getElementById(innerId);
        const overlay = document.getElementById(overlayId);
        inner.style.transition = upTransition;
        if (dy > closeThreshold) {
            if (overlay) {
                if (isOverlayBg) { overlay.style.transition = 'background 0.3s ease'; overlay.style.background = 'rgba(0,0,0,0)'; }
                else { overlay.style.transition = 'opacity 0.3s ease'; overlay.style.opacity = '0'; }
            }
            inner.style.height = baseH + 'px';
            if (onClose) onClose(inner, overlay);
        } else if (expandThreshold && dy < -expandThreshold && onExpand) {
            if (overlay) {
                if (isOverlayBg) { overlay.style.transition = 'background 0.3s ease'; overlay.style.background = ''; }
                else { overlay.style.transition = 'opacity 0.3s ease'; overlay.style.opacity = ''; }
            }
            inner.style.height = '';
            inner.style.transform = 'translateY(0)';
            onExpand();
        } else {
            if (overlay) {
                if (isOverlayBg) { overlay.style.transition = 'background 0.3s ease'; overlay.style.background = ''; }
                else { overlay.style.transition = 'opacity 0.3s ease'; overlay.style.opacity = ''; }
            }
            inner.style.height = baseH + 'px';
            inner.style.transform = 'translateY(0)';
            setTimeout(() => { inner.style.height = ''; }, 500);
        }
    });

    handle.addEventListener('pointercancel', () => {
        dragging = false;
        const inner = document.getElementById(innerId);
        inner.style.transition = 'transform 0.3s var(--ease), height 0.3s var(--ease)';
        inner.style.transform = 'translateY(0)';
        inner.style.height = '';
        const overlay = document.getElementById(overlayId);
        if (overlay) {
            if (isOverlayBg) overlay.style.background = '';
            else overlay.style.opacity = '';
        }
    });
}

function setupHorizontalDrag(handleId, drawerId, backdropId, opts = {}) {
    const handle = document.getElementById(handleId);
    if (!handle) return;
    const { closeThreshold = 100, onClose } = opts;
    let startX = 0, dx = 0, dragging = false, baseW = 0;

    handle.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.modal-bar-close, .drawer-close')) return;
        dragging = true; startX = e.clientX; dx = 0;
        const drawer = document.getElementById(drawerId);
        baseW = drawer.getBoundingClientRect().width;
        handle.setPointerCapture(e.pointerId);
        drawer.style.transition = 'none';
        drawer.style.width = baseW + 'px';
        e.preventDefault();
    });

    handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        const drawer = document.getElementById(drawerId);
        const backdrop = document.getElementById(backdropId);
        if (dx > 0) {
            drawer.style.transform = `translateX(${dx}px)`;
            drawer.style.width = baseW + 'px';
            if (backdrop) backdrop.style.opacity = String(Math.max(0, 1 - dx / 300));
        } else {
            drawer.style.transform = 'translateX(0)';
            drawer.style.width = (baseW + Math.abs(dx) * 0.25) + 'px';
        }
    });

    handle.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const drawer = document.getElementById(drawerId);
        const backdrop = document.getElementById(backdropId);
        drawer.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1), width 0.5s cubic-bezier(.22,1,.36,1)';
        if (dx > closeThreshold) {
            if (backdrop) { backdrop.style.transition = 'opacity 0.3s ease'; backdrop.style.opacity = '0'; }
            drawer.style.width = baseW + 'px';
            drawer.style.transform = 'translateX(100%)';
            if (onClose) onClose(drawer, backdrop);
        } else {
            if (backdrop) { backdrop.style.transition = 'opacity 0.3s ease'; backdrop.style.opacity = ''; }
            drawer.style.width = baseW + 'px';
            drawer.style.transform = 'translateX(0)';
            setTimeout(() => { drawer.style.width = ''; }, 500);
        }
    });

    handle.addEventListener('pointercancel', () => {
        dragging = false;
        const drawer = document.getElementById(drawerId);
        drawer.style.transition = 'transform 0.3s var(--ease), width 0.3s var(--ease)';
        drawer.style.transform = 'translateX(0)';
        drawer.style.width = '';
        const backdrop = document.getElementById(backdropId);
        if (backdrop) backdrop.style.opacity = '';
    });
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
    // Drag-Handlers
    setupVerticalDrag('pm-drag-handle', 'pm-inner', 'pm-backdrop', {
        closeThreshold: 100,
        expandThreshold: 60,
        upTransition: 'transform 0.5s cubic-bezier(.22,1,.36,1), height 0.5s cubic-bezier(.22,1,.36,1), border-radius 0.4s var(--ease)',
        onClose: () => closeProduktModal(),
        onExpand: () => { if (document.getElementById('produkt-modal').classList.contains('pm-peek')) pmExpandFull(); }
    });
    setupVerticalDrag('info-drag-handle', 'info-inner', 'info-backdrop', {
        closeThreshold: 100,
        onClose: () => closeInfoModal()
    });
    setupVerticalDrag('grid-drag-handle', 'grid-overlay-inner', 'grid-overlay', {
        closeThreshold: 120,
        isOverlayBg: true,
        onClose: () => closeGrid()
    });
    setupHorizontalDrag('cart-drag-handle', 'cart-drawer', 'cart-backdrop', {
        closeThreshold: 100,
        onClose: (drawer, backdrop) => {
            setTimeout(() => {
                drawer.classList.replace('cart-open', 'cart-closed');
                if (backdrop) { backdrop.classList.add('hidden'); backdrop.style.opacity = ''; backdrop.style.transition = ''; }
                drawer.style.transition = '';
                drawer.style.transform  = '';
                drawer.style.width      = '';
                unlockScroll();
            }, 350);
        }
    });
    setupHorizontalDrag('auth-drag-handle', 'auth-drawer', 'auth-backdrop', {
        closeThreshold: 100,
        onClose: (drawer, backdrop) => {
            setTimeout(() => {
                drawer.classList.replace('auth-open', 'auth-closed');
                if (backdrop) { backdrop.classList.add('hidden'); backdrop.style.opacity = ''; backdrop.style.transition = ''; }
                drawer.style.transition = '';
                drawer.style.transform  = '';
                drawer.style.width      = '';
                unlockScroll();
            }, 350);
        }
    });
    setupHorizontalDrag('menu-drag-handle', 'mobile-menu', 'mobile-menu-backdrop', {
        closeThreshold: 80,
        onClose: (drawer, backdrop) => {
            setTimeout(() => {
                closeMobileMenu();
                drawer.style.transition = '';
                drawer.style.transform  = '';
                drawer.style.width      = '';
            }, 350);
        }
    });

    // Suche
    initSearchInput();

    // Nav Scroll-Fade
    initNavFade();

    // Daten laden
    await fetchCsrfToken();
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
    const mobileLinks = document.getElementById('mobile-menu-links');
    const alle = document.createElement('a');
    alle.className   = 'nav-link nav-link-alle';
    alle.textContent = 'Alle Parfüms';
    alle.href        = '#';
    alle.onclick     = (e) => { e.preventDefault(); openGridAll(); };
    nav.appendChild(alle);

    // Mobile menu: "Alle Parfüms"
    const mAlle = document.createElement('a');
    mAlle.textContent = 'Alle Parfüms';
    mAlle.href        = '#';
    mAlle.onclick     = (e) => { e.preventDefault(); closeMobileMenu(); openGridAll(); };
    mobileLinks.appendChild(mAlle);

    alleKategorien.forEach(k => {
        const a = document.createElement('a');
        a.className   = 'nav-link';
        a.textContent = k.name;
        a.href        = '#';
        a.onclick     = (e) => { e.preventDefault(); openGridWithKategorie(k.name); };
        nav.appendChild(a);

        // Mobile menu link
        const m = document.createElement('a');
        m.textContent = k.name;
        m.href        = '#';
        m.onclick     = (e) => { e.preventDefault(); closeMobileMenu(); openGridWithKategorie(k.name); };
        mobileLinks.appendChild(m);
    });
}

// ── MOBILE MENU ──────────────────────────────────────────────
function toggleMobileMenu() {
    toggleDrawer('mobile-menu', 'mobile-menu-backdrop', 'mobile-menu-open', 'mobile-menu-closed');
}

function closeMobileMenu() {
    closeDrawer('mobile-menu', 'mobile-menu-backdrop', 'mobile-menu-open', 'mobile-menu-closed');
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

// ── GLOBALE EVENT-HANDLER ──────────────────────────────────────
document.addEventListener('click', (e) => {
    if (!e.target.closest('.merge-pill-wrap') && !e.target.closest('.merge-popup'))
        document.querySelectorAll('.merge-popup').forEach(p => p.classList.add('hidden'));
    if (!e.target.closest('#search-dropdown') && !e.target.closest('#search-btn'))
        schliesseSearch();
    if (e.target.id === 'pm-backdrop') closeProduktModal();
    if (e.target.id === 'info-backdrop') closeInfoModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (aktuellesModalArtikelId) {
        const modal = document.getElementById('produkt-modal');
        if (modal.classList.contains('pm-full')) pmToPeek();
        else closeProduktModal();
        return;
    }
    const infoModal = document.getElementById('info-modal');
    if (infoModal && !infoModal.classList.contains('hidden')) closeInfoModal();
});

// ── PRODUKT MODAL ─────────────────────────────────────────────
let aktuellesModalArtikelId = null;


function openProduktModal(artikelId) {
    const artikel = findeArtikel(artikelId);
    if (!artikel) return;
    if (_openSheets.has('info-inner')) closeInfoModal();

    const modal = document.getElementById('produkt-modal');
    const isOpen = !modal.classList.contains('hidden');

    aktuellesModalArtikelId = artikelId;
    renderPmHero(artikel);

    const isMobile = window.innerWidth <= 650;

    if (isOpen) {
        document.getElementById('pm-scroll').scrollTo({ top: 0, behavior: 'smooth' });
        if (modal.classList.contains('pm-full')) {
            document.getElementById('pm-bar-title').textContent = isMobile ? 'Ähnliche Düfte' : artikel.name;
            pmPopulateGrid();
        }
        showSheet('pm-inner', 'pm-backdrop');
    } else {
        modal.classList.remove('hidden', 'pm-full', 'pm-peek');

        if (isMobile) {
            modal.classList.add('pm-full');
            document.getElementById('pm-grid-section').classList.remove('hidden');
            document.getElementById('pm-bar-title').textContent = 'Ähnliche Düfte';
            pmPopulateGrid();
        } else {
            document.getElementById('pm-grid-section').classList.add('hidden');
            modal.classList.add('pm-peek');
        }

        showSheet('pm-inner', 'pm-backdrop');
    }
}

function renderPmHero(artikel) {
    // Build per-concentration images (one entry per konz)
    /** @type {{ url: string, konz: string | null }[]} */
    const bilderMap = [];
    const seenUrls  = new Set();

    // Collect one image per concentration from konz_details
    (artikel.konzentrationen || []).forEach(k => {
        const kd  = artikel.konz_details?.[k];
        const url = kd?.bild_url || artikel.varianten?.find(v => v.konzentration === k && v.bild_url)?.bild_url;
        if (url && !seenUrls.has(url)) {
            seenUrls.add(url);
            bilderMap.push({ url, konz: k });
        }
    });
    // Fallback: article-level image if no per-konz images
    if (bilderMap.length === 0 && artikel.bild_url) {
        bilderMap.push({ url: artikel.bild_url, konz: null });
    }

    // Determine initial concentration
    const ersteKonz = artikel.konzentrationen?.[0] || null;
    const kd = ersteKonz && artikel.konz_details?.[ersteKonz];
    const beschreibung = kd?.beschreibung || artikel.beschreibung || '';
    const kopfnoten    = kd?.kopfnoten   || artikel.kopfnoten || '';
    const herznoten    = kd?.herznoten   || artikel.herznoten || '';
    const basisnoten   = kd?.basisnoten  || artikel.basisnoten || '';

    const details = [
        { label: 'Geschlecht',  val: artikel.geschlecht },
        { label: 'Duftfamilie', val: artikel.duftfamilie },
        { label: 'Kopfnoten',  val: kopfnoten },
        { label: 'Herznoten',  val: herznoten },
        { label: 'Basisnoten', val: basisnoten }
    ].filter(d => d.val);

    // Price for the initial concentration
    const konzVarianten = ersteKonz
        ? artikel.varianten.filter(v => v.konzentration === ersteKonz)
        : artikel.varianten;
    const minPreis = konzVarianten.length
        ? Math.min(...konzVarianten.map(v => v.preis))
        : artikel.preis;

    document.getElementById('pm-bar-title').textContent = artikel.name;

    modalKarteState[artikel.id] = { konzentration: null, ml: null, menge: 1 };
    const mergeKonzOpts = (artikel.konzentrationen || []).map(k => `
        <button class="merge-groesse-opt" onclick="modalWaehleKonzentration(${artikel.id},'${escapeHtml(k)}')">${escapeHtml(konzKurz(k))}</button>
    `).join('');

    const kats = alleKategorien.filter(k => k.artikel.some(a => a.id === artikel.id)).map(k => k.name);

    // Find image index for initial concentration
    const initialImgIdx = ersteKonz ? bilderMap.findIndex(b => b.konz === ersteKonz) : 0;
    const startIdx = initialImgIdx >= 0 ? initialImgIdx : 0;

    document.getElementById('pm-hero').innerHTML = `
        <div class="pm-hero-img">
            <div class="pm-hero-img-main" id="pm-bild-main">
                ${bilderMap[startIdx]
                    ? `<img src="${escapeHtml(bilderMap[startIdx].url)}" alt="${escapeHtml(artikel.name)}">`
                    : `<span class="pm-placeholder">${escapeHtml(artikel.name)}</span>`}
            </div>
            ${bilderMap.length > 1 ? `
                <div class="pm-hero-thumbs" id="pm-thumbs">
                    ${bilderMap.map((b, i) => `
                        <div class="pm-thumb ${i === startIdx ? 'active' : ''}" onclick="pmWechselBild(${i})" title="${escapeHtml(b.konz || '')}">
                            <img src="${escapeHtml(b.url)}" alt="${escapeHtml(b.konz || 'Bild ' + (i + 1))}">
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
        <div class="pm-hero-info">
            <p class="pm-hero-marke">${escapeHtml(artikel.marke || '')}</p>
            <div class="pm-hero-name-row">
                <h2 class="pm-hero-name">${escapeHtml(artikel.name)}</h2>
                ${ersteKonz ? `<span class="pm-konz-badge" id="pm-konz-badge">${escapeHtml(ersteKonz)}</span>` : ''}
            </div>
            ${kats.length ? `<p class="pm-hero-kats">${kats.map(k => escapeHtml(k)).join(' · ')}</p>` : ''}
            <p class="pm-hero-desc">${escapeHtml(beschreibung)}</p>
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
            <div class="pm-hero-preis" id="pm-hero-preis">ab € ${minPreis.toFixed(2)}</div>
        </div>
        <div class="pm-hero-preis-row">
            <div class="pm-hero-preis" id="pm-hero-preis-mobile">ab € ${minPreis.toFixed(2)}</div>
        </div>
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
    `;

    // Store bilderMap for thumb click lookups
    artikel._bilderMap = bilderMap;
    artikel._activeKonz = ersteKonz;
}

function closeProduktModal() {
    hideSheet('pm-inner', 'pm-backdrop', {
        onHidden: () => {
            const modal = document.getElementById('produkt-modal');
            modal.classList.add('hidden');
            modal.classList.remove('pm-peek', 'pm-full');
            document.getElementById('pm-grid').innerHTML = '';
            aktuellesModalArtikelId = null;
        }
    });
}

function pmExpandFull() {
    const modal = document.getElementById('produkt-modal');
    if (modal.classList.contains('pm-full')) return;
    const inner = document.getElementById('pm-inner');
    inner.style.transition = 'height 0.4s var(--ease), border-radius 0.3s var(--ease)';
    modal.classList.remove('pm-peek');
    modal.classList.add('pm-full');
    document.getElementById('pm-grid-section').classList.remove('hidden');
    document.getElementById('pm-bar-title').textContent = 'Ähnliche Düfte';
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
    // Restore product name
    if (aktuellesModalArtikelId) {
        const a = findeArtikel(aktuellesModalArtikelId);
        if (a) document.getElementById('pm-bar-title').textContent = a.name;
    }
}

function pmPopulateGrid() {
    const current = findeArtikel(aktuellesModalArtikelId);
    if (!current) return;

    const curNoten = _parseNoten(current);
    const curFamilie = (current.duftfamilie || '').split(' ')[0].toLowerCase();

    let alle = alleKategorien.flatMap(k => k.artikel.map(a => ({ ...a, _katSlug: k.slug })));
    const seen = new Set();
    alle = alle.filter(a => {
        if (a.id === current.id || seen.has(a.id)) return false;
        seen.add(a.id); return true;
    });

    // Score similarity
    const scored = alle.map(a => {
        let score = 0;
        const aFamilie = (a.duftfamilie || '').split(' ')[0].toLowerCase();
        if (curFamilie && aFamilie === curFamilie) score += 3;
        if (current.geschlecht === a.geschlecht) score += 2;
        score += _notenOverlap(curNoten, _parseNoten(a));
        return { ...a, _score: score };
    });

    scored.sort((a, b) => b._score - a._score || a.name.localeCompare(b.name, 'de'));
    const items = scored.slice(0, 12);

    document.getElementById('pm-grid-cats').innerHTML = '';
    const grid = document.getElementById('pm-grid');
    grid.innerHTML = '';
    items.forEach(a => grid.appendChild(erstelleKarte(a, a._katSlug)));
}

function _parseNoten(a) {
    return [a.kopfnoten, a.herznoten, a.basisnoten]
        .filter(Boolean)
        .join(', ')
        .split(/,\s*/)
        .map(n => n.trim().toLowerCase())
        .filter(Boolean);
}

function _notenOverlap(a, b) {
    const setB = new Set(b);
    return a.filter(n => setB.has(n)).length;
}

function pmWechselBild(index) {
    if (!aktuellesModalArtikelId) return;
    const artikel = findeArtikel(aktuellesModalArtikelId);
    if (!artikel || !artikel._bilderMap) return;
    const entry = artikel._bilderMap[index];
    if (!entry) return;

    // Update main image
    document.getElementById('pm-bild-main').innerHTML = `<img src="${escapeHtml(entry.url)}" alt="${escapeHtml(artikel.name)}">`;
    document.querySelectorAll('#pm-thumbs .pm-thumb').forEach((t, i) => t.classList.toggle('active', i === index));

    // If this thumb corresponds to a concentration, update all details
    if (entry.konz) {
        updateModalKonz(artikel, entry.konz);

        // Sync buy pills if the merge is expanded
        const expanded = document.getElementById(`m-merge-expanded-${artikel.id}`);
        if (expanded && !expanded.classList.contains('hidden')) {
            _mergeWaehleKonz('modal', artikel.id, entry.konz);
        }
    }
}

function updateModalBild(itemId, konzentration) {
    const artikel = findeArtikel(itemId);
    if (!artikel) return;

    // Bild aktualisieren
    const variantBild = artikel.varianten.find(v => v.konzentration === konzentration && v.bild_url);
    const kd = artikel.konz_details?.[konzentration];
    const bildUrl = kd?.bild_url || variantBild?.bild_url;
    if (bildUrl) {
        const el = document.getElementById('pm-bild-main');
        if (el) el.innerHTML = `<img src="${escapeHtml(bildUrl)}" alt="${escapeHtml(artikel.name)}">`;
    }

    // Sync thumb highlight
    if (artikel._bilderMap) {
        const idx = artikel._bilderMap.findIndex(b => b.konz === konzentration);
        if (idx >= 0) {
            document.querySelectorAll('#pm-thumbs .pm-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
        }
    }

    // Update all per-concentration details
    updateModalKonz(artikel, konzentration);
}

/**
 * Update description, notes, badge, and price for a given concentration.
 * @param {Artikel} artikel
 * @param {string} konzentration
 */
function updateModalKonz(artikel, konzentration) {
    if (artikel._activeKonz === konzentration) return;
    artikel._activeKonz = konzentration;

    const kd = artikel.konz_details?.[konzentration];

    // Badge
    const badge = document.getElementById('pm-konz-badge');
    if (badge) badge.textContent = konzentration;

    // Description
    const descEl = document.querySelector('.pm-hero-desc');
    if (descEl) descEl.textContent = kd?.beschreibung || artikel.beschreibung || '';

    // Detail rows (Kopfnoten, Herznoten, Basisnoten)
    const notenMap = {
        'Kopfnoten':  kd?.kopfnoten  || artikel.kopfnoten  || '',
        'Herznoten':  kd?.herznoten  || artikel.herznoten  || '',
        'Basisnoten': kd?.basisnoten || artikel.basisnoten || ''
    };
    document.querySelectorAll('.pm-detail-row').forEach(row => {
        const label = row.querySelector('.pm-detail-label')?.textContent;
        const valEl = row.querySelector('.pm-detail-value');
        if (valEl && notenMap[label] !== undefined) {
            valEl.textContent = notenMap[label];
        }
    });

    // Price for this concentration
    const konzVarianten = artikel.varianten.filter(v => v.konzentration === konzentration);
    if (konzVarianten.length) {
        const minP = Math.min(...konzVarianten.map(v => v.preis));
        const preisText = `ab € ${minP.toFixed(2)}`;
        const preisEl = document.getElementById('pm-hero-preis');
        if (preisEl) preisEl.textContent = preisText;
        const preisMob = document.getElementById('pm-hero-preis-mobile');
        if (preisMob) preisMob.textContent = preisText;
    }
}

// ── INFO MODAL (Inhalte in infoContent.js) ───────────────────

// infoSeiten wird in infoContent.js definiert (vor main.js geladen)
function openInfoModal(key) {
    const seite = infoSeiten[key];
    if (!seite) return;

    const modal = document.getElementById('info-modal');
    const body  = document.getElementById('info-body');

    document.getElementById('info-bar-title').textContent = seite.titel;
    body.innerHTML = seite.inhalt;
    body.classList.toggle('mag-article', !!seite.isArticle);
    document.getElementById('info-scroll').scrollTo(0, 0);

    modal.classList.remove('hidden');
    showSheet('info-inner', 'info-backdrop');
}

function closeInfoModal() {
    hideSheet('info-inner', 'info-backdrop', {
        duration: 350,
        onHidden: () => {
            document.getElementById('info-modal').classList.add('hidden');
        }
    });
}

/** Produkt- und Info-Modal liegen über der Übersicht und müssen weichen, bevor sie neuen Inhalt zeigt */
function closeDetailSheets() {
    if (_openSheets.has('pm-inner')) closeProduktModal();
    if (_openSheets.has('info-inner')) closeInfoModal();
}

function zurStartseite() {
    closeDetailSheets();
    if (_openSheets.has('grid-overlay-inner')) closeGrid();
    // unlockScroll() springt beim Schließen an diese Stelle
    document.body.dataset.scrollY = '0';
    window.scrollTo({ top: 0 });
}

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

function initSearchInput() {
    const input = document.getElementById('search-input');
    if (!input) return;
    let _searchTimer = null;
    input.addEventListener('input', () => {
        clearTimeout(_searchTimer);
        _searchTimer = setTimeout(() => {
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
        }, 150);
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') schliesseSearch();
    });
}

function sucheNavigiere(artikelId) {
    schliesseSearch();
    openProduktModal(artikelId);
}

// ── NAV SCROLL FADE INDICATOR ─────────────────────────────────
function initNavFade() {
    const navLinks = document.getElementById('nav-links');
    const navFade  = document.getElementById('nav-fade');
    const wrap     = navLinks?.closest('.nav-links-wrap');
    if (!navLinks || !navFade || !wrap) return;

    function updateFade() {
        const atEnd = navLinks.scrollLeft + navLinks.clientWidth >= navLinks.scrollWidth - 2;
        navFade.classList.toggle('hidden', atEnd);
        const mask = atEnd ? 'none' : 'linear-gradient(to right, black 88%, transparent 100%)';
        wrap.style.maskImage = mask;
        wrap.style.webkitMaskImage = mask;
    }

    navLinks.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);
    setTimeout(updateFade, 200);
}