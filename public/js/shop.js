// ── UNIFIED MERGE BUY SYSTEM ──────────────────────────────────
// Shared logic for product cards (prefix='') and slideshow (prefix='s-')

function _mergePrefix(ctx) { return ctx === 'slide' ? 's-' : ctx === 'modal' ? 'm-' : ''; }
function _mergeState(ctx)  { return ctx === 'slide' ? slideKarteState : ctx === 'modal' ? modalKarteState : karteState; }

function _mergeExpand(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const collapsed = document.getElementById(`${p}merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`${p}merge-expanded-${itemId}`);

    if (!state[itemId]) {
        state[itemId] = { konzentration: null, ml: null, menge: 1 };
    } else {
        state[itemId].menge = 1;
    }

    document.getElementById(`${p}pill-konz-label-${itemId}`).textContent =
        state[itemId].konzentration ? konzKurz(state[itemId].konzentration) : 'Konz.';
    document.getElementById(`${p}pill-ml-label-${itemId}`).textContent = state[itemId].ml || 'ml';
    document.getElementById(`${p}pill-menge-label-${itemId}`).textContent = '1';

    if (state[itemId].konzentration) _mergeUpdateMlPopup(ctx, itemId);
    _mergeUpdateCartBtn(ctx, itemId);

    collapsed.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
    collapsed.style.transform  = 'scale(0.85)';
    collapsed.style.opacity    = '0';

    setTimeout(() => {
        collapsed.classList.add('hidden');
        expanded.classList.remove('hidden');
        expanded.style.opacity   = '0';
        expanded.style.transform = 'scale(0.9)';
        requestAnimationFrame(() => {
            expanded.style.transition = 'opacity 0.25s ease, transform 0.3s cubic-bezier(.34,1.56,.64,1)';
            expanded.style.opacity    = '1';
            expanded.style.transform  = 'scale(1)';
        });
    }, 150);
}

function _mergeCollapse(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const collapsed = document.getElementById(`${p}merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`${p}merge-expanded-${itemId}`);
    _mergeClosePopups(ctx, itemId);

    const cartBtn = document.getElementById(`${p}merge-cart-btn-${itemId}`);
    if (cartBtn) {
        cartBtn.style.background  = '';
        cartBtn.style.borderColor = '';
        cartBtn.classList.remove('merge-cart-btn-aktiv');
        cartBtn.classList.add('merge-cart-btn-disabled');
        cartBtn.innerHTML = ICON_CART;
    }

    expanded.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
    expanded.style.opacity    = '0';
    expanded.style.transform  = 'scale(0.9)';

    setTimeout(() => {
        expanded.classList.add('hidden');
        collapsed.classList.remove('hidden');
        collapsed.style.opacity   = '0';
        collapsed.style.transform = 'scale(0.9)';
        requestAnimationFrame(() => {
            collapsed.style.transition = 'opacity 0.25s ease, transform 0.3s cubic-bezier(.34,1.56,.64,1)';
            collapsed.style.opacity    = '1';
            collapsed.style.transform  = 'scale(1)';
        });
    }, 150);
}

function _mergeTogglePopup(ctx, typ, itemId) {
    const p = _mergePrefix(ctx);
    const popup = document.getElementById(`${p}popup-${typ}-${itemId}`);
    const isHidden = popup.classList.contains('hidden');
    _mergeClosePopups(ctx, itemId);
    if (isHidden) popup.classList.remove('hidden');
}

function _mergeClosePopups(ctx, itemId) {
    const p = _mergePrefix(ctx);
    ['konz', 'ml'].forEach(typ => {
        const el = document.getElementById(`${p}popup-${typ}-${itemId}`);
        if (el) el.classList.add('hidden');
    });
}

function _mergeWaehleKonz(ctx, itemId, konz) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    state[itemId].konzentration = konz;
    state[itemId].ml = null;
    document.getElementById(`${p}pill-konz-label-${itemId}`).textContent = konzKurz(konz);
    document.getElementById(`${p}pill-ml-label-${itemId}`).textContent   = 'ml';

    if (ctx === 'card') updateKarteBild(itemId, konz);
    if (ctx === 'modal') updateModalBild(itemId, konz);

    const popup = document.getElementById(`${p}popup-konz-${itemId}`);
    if (popup) popup.querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent.trim() === konzKurz(konz)));

    _mergeUpdateMlPopup(ctx, itemId);
    _mergeClosePopups(ctx, itemId);
    _mergeUpdateCartBtn(ctx, itemId);
}

function _mergeUpdateMlPopup(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const artikel = findeArtikel(itemId);
    if (!artikel || !state[itemId].konzentration) return;

    const mlOptionen = artikel.varianten
        .filter(v => v.konzentration === state[itemId].konzentration)
        .map(v => v.ml);

    const popup = document.getElementById(`${p}popup-ml-${itemId}`);
    if (!popup) return;
    const fnName = ctx === 'slide' ? 'slideWaehleMl' : ctx === 'modal' ? 'modalWaehleMl' : 'waehleMl';
    popup.innerHTML = mlOptionen.map(ml =>
        `<button class="merge-groesse-opt" onclick="${fnName}(${itemId},'${ml}')">${ml}</button>`
    ).join('');
}

function _mergeWaehleMl(ctx, itemId, ml) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    state[itemId].ml = ml;
    document.getElementById(`${p}pill-ml-label-${itemId}`).textContent = ml;
    document.getElementById(`${p}popup-ml-${itemId}`)
        .querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent === ml));
    _mergeClosePopups(ctx, itemId);
    _mergeUpdateCartBtn(ctx, itemId);
}

function _mergeAenderMenge(ctx, itemId, delta) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    state[itemId].menge = Math.max(1, Math.min(10, (state[itemId].menge || 1) + delta));
    document.getElementById(`${p}pill-menge-label-${itemId}`).textContent = state[itemId].menge;
}

function _mergeUpdateCartBtn(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const btn = document.getElementById(`${p}merge-cart-btn-${itemId}`);
    if (!btn) return;
    const bereit = !!(state[itemId].konzentration && state[itemId].ml);
    btn.classList.toggle('merge-cart-btn-aktiv',    bereit);
    btn.classList.toggle('merge-cart-btn-disabled', !bereit);
}

async function _mergeKaufen(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const artikel = findeArtikel(itemId);
    if (!artikel) return;

    if (!state[itemId]?.konzentration || !state[itemId]?.ml) return;

    const variante = artikel.varianten.find(v =>
        v.konzentration === state[itemId].konzentration && v.ml === state[itemId].ml);
    if (!variante) return;

    const cartBtn = document.getElementById(`${p}merge-cart-btn-${itemId}`);
    if (cartBtn) {
        cartBtn.style.background  = '#34C759';
        cartBtn.style.borderColor = '#34C759';
        cartBtn.innerHTML = ICON_CHECK;
    }

    try {
        await fetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: variante.id, menge: state[itemId].menge })
        });
    } catch (err) {
        console.error('Warenkorb Fehler:', err);
    }

    const navBtn = document.getElementById('cart-btn');
    if (navBtn) { navBtn.style.transform = 'scale(1.25)'; setTimeout(() => navBtn.style.transform = '', 200); }

    state[itemId] = { konzentration: null, ml: null, menge: 1 };
    const collapseFn = ctx === 'slide' ? slideCollapse : ctx === 'modal' ? modalCollapse : mergeCollapse;
    setTimeout(() => collapseFn(itemId), 650);
    await ladeWarenkorb();
}

// ── CARD MERGE API ─────────────────────────────────────────────
function mergeExpand(itemId)                { _mergeExpand('card', itemId); }
function mergeCollapse(itemId)              { _mergeCollapse('card', itemId); }
function toggleMergePopup(typ, itemId)      { _mergeTogglePopup('card', typ, itemId); }
function waehleKonzentration(itemId, konz)  { _mergeWaehleKonz('card', itemId, konz); }
function waehleMl(itemId, ml)               { _mergeWaehleMl('card', itemId, ml); }
function aenderMenge(itemId, delta)         { _mergeAenderMenge('card', itemId, delta); }
async function mergeKaufen(itemId)          { await _mergeKaufen('card', itemId); }

// ── MODAL MERGE API ────────────────────────────────────────────
function modalExpand(itemId)                    { _mergeExpand('modal', itemId); }
function modalCollapse(itemId)                  { _mergeCollapse('modal', itemId); }
function modalTogglePopup(typ, itemId)          { _mergeTogglePopup('modal', typ, itemId); }
function modalWaehleKonzentration(itemId, konz) { _mergeWaehleKonz('modal', itemId, konz); }
function modalWaehleMl(itemId, ml)              { _mergeWaehleMl('modal', itemId, ml); }
function modalAenderMenge(itemId, delta)        { _mergeAenderMenge('modal', itemId, delta); }
async function modalKaufen(itemId)              { await _mergeKaufen('modal', itemId); }

// ── PRODUKT KARTE ─────────────────────────────────────────────
function erstelleKarte(item, katSlug) {
    const karte = document.createElement('div');
    karte.className = 'produkt-karte';

    if (!karteState[item.id]) karteState[item.id] = { konzentration: null, ml: null, menge: 1 };

    const konzPills = (item.konzentrationen || []).map((k, i) => `
        <span class="konz-pill ${i === 0 ? 'active' : ''}"
              onclick="konzWechsel(event,${item.id},${i})"
              title="${escapeHtml(k)}">
            ${escapeHtml(konzKurz(k))}
        </span>
    `).join('');

    const mergeKonzOpts = (item.konzentrationen || []).map(k => `
        <button class="merge-groesse-opt" onclick="waehleKonzentration(${item.id},'${escapeHtml(k)}')">${escapeHtml(konzKurz(k))}</button>
    `).join('');

    karte.innerHTML = `
        <div class="karte-bild" id="bild-wrap-${item.id}">
            <div class="karte-bild-inner">
                ${item.bild_url ? `<img src="${escapeHtml(item.bild_url)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display=''">` : ''}
                <span class="karte-placeholder" ${item.bild_url ? 'style="display:none"' : ''}>${escapeHtml(item.name)}</span>
                <span class="karte-marke">${escapeHtml(item.marke || '')}</span>
            </div>
            <button class="karte-plus-btn" onclick="event.stopPropagation();openProduktModal(${item.id})" title="Details">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </button>
        </div>
        <div class="karte-konz" id="konz-${item.id}">${konzPills}</div>
        <div class="karte-name">${escapeHtml(item.name)}</div>
        <div class="karte-desc">${escapeHtml(item.beschreibung || '')}</div>
        <div class="karte-spacer"></div>
        <div class="karte-preis" id="preis-${item.id}">ab € ${item.preis.toFixed(2)}</div>
        <div class="karte-actions">
            <div class="merge-wrap" id="merge-${item.id}">
                <div class="merge-collapsed" id="merge-collapsed-${item.id}">
                    <button class="merge-kaufen-btn" onclick="mergeExpand(${item.id})">Kaufen</button>
                </div>
                <div class="merge-expanded hidden" id="merge-expanded-${item.id}">
                    <div class="merge-pills">
                        <div class="merge-pill-wrap" id="pill-konz-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('konz',${item.id})">
                                <span class="merge-pill-label" id="pill-konz-label-${item.id}">Konz.</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-konz-${item.id}">${mergeKonzOpts}</div>
                        </div>
                        <div class="merge-pill-wrap" id="pill-ml-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('ml',${item.id})">
                                <span class="merge-pill-label" id="pill-ml-label-${item.id}">ml</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-ml-${item.id}"></div>
                        </div>
                        <div class="merge-pill-wrap" id="pill-menge-${item.id}">
                            <div class="merge-pill merge-pill-menge">
                                <button class="menge-minus" onclick="aenderMenge(${item.id},-1)">−</button>
                                <span class="merge-pill-label" id="pill-menge-label-${item.id}">1</span>
                                <button class="menge-plus" onclick="aenderMenge(${item.id},+1)">+</button>
                            </div>
                        </div>
                        <button class="merge-cart-btn merge-cart-btn-disabled" id="merge-cart-btn-${item.id}"
                                onclick="mergeKaufen(${item.id})">${ICON_CART}</button>
                    </div>
                    <button class="merge-close-btn" onclick="mergeCollapse(${item.id})">✕</button>
                </div>
            </div>
            <button class="herz-btn ${wishlistIds.has(item.id) ? 'herz-aktiv' : ''}"
                data-id="${item.id}"
                onclick="wishlistToggle(event,${item.id})"
                title="Zur Wunschliste">
                ${herzSVG(wishlistIds.has(item.id))}
            </button>
        </div>
    `;

    return karte;
}

// ── BILD PRO KONZENTRATION ────────────────────────────────────
function updateKarteBild(itemId, konzentration) {
    const artikel = findeArtikel(itemId);
    if (!artikel) return;
    const variantBild = artikel.varianten.find(v => v.konzentration === konzentration && v.bild_url);
    const bildUrl = variantBild ? variantBild.bild_url : artikel.bild_url;
    const inner = document.querySelector(`#bild-wrap-${itemId} .karte-bild-inner`);
    if (!inner) return;
    const img = inner.querySelector('img');
    if (bildUrl) {
        if (img) { img.src = bildUrl; }
        else {
            const neu = document.createElement('img');
            neu.src = bildUrl;
            neu.alt = artikel.name;
            neu.loading = 'lazy';
            neu.onerror = function() { this.remove(); };
            inner.insertBefore(neu, inner.firstChild);
        }
    } else if (img) { img.remove(); }
}

// ── KONZENTRATION WECHSEL (Karten-Pills) ─────────────────────
function konzWechsel(e, itemId, index) {
    e.stopPropagation();
    const artikel = findeArtikel(itemId);
    if (!artikel) return;
    const sel = artikel.konzentrationen[index];
    if (!sel) return;

    document.querySelectorAll(`#konz-${itemId} .konz-pill`)
        .forEach((p, i) => p.classList.toggle('active', i === index));

    const konzV = artikel.varianten.filter(v => v.konzentration === sel);
    const minP  = Math.min(...konzV.map(v => v.preis));
    const preisEl = document.getElementById(`preis-${itemId}`);
    if (preisEl) preisEl.textContent = `ab € ${minP.toFixed(2)}`;

    if (karteState[itemId]) {
        karteState[itemId].konzentration = sel;
        karteState[itemId].ml = null;
    }

    updateKarteBild(itemId, sel);
}

// ── SLIDER ────────────────────────────────────────────────────
function slide(slug, dir) {
    const track = document.getElementById(`track-${slug}`);
    if (!track) return;
    const karte = track.querySelector('.produkt-karte');
    if (!karte) return;
    const gap   = parseFloat(getComputedStyle(track).gap) || 32;
    const step  = karte.offsetWidth + gap;
    const ziel  = Math.round((track.scrollLeft + dir * step) / step) * step;
    smoothScroll(track, ziel, 750);
}

function smoothScroll(el, ziel, dauer) {
    const start   = el.scrollLeft;
    const distanz = ziel - start;
    if (!distanz) return;

    el.style.scrollSnapType = 'none';
    const t0 = performance.now();
    function step(now) {
        const p    = Math.min((now - t0) / dauer, 1);
        const ease = 1 - Math.pow(1 - p, 4.5);
        el.scrollLeft = start + distanz * ease;
        if (p < 1) requestAnimationFrame(step);
        else el.style.scrollSnapType = 'x mandatory';
    }
    requestAnimationFrame(step);
}

// ── GRID OVERLAY ─────────────────────────────────────────────
let gridFilter = { geschlecht: 'alle', duftfamilie: 'alle', sort: 'name' };

function openGrid(slug) {
    if (slug) {
        const kat = alleKategorien.find(k => k.slug === slug);
        if (kat) {
            openGridAll();
            const container = document.getElementById('grid-overlay-items');
            container.innerHTML = '';
            document.getElementById('grid-overlay-title').textContent = kat.name;
            kat.artikel.forEach(a => container.appendChild(erstelleKarte(a, kat.slug)));
            document.getElementById('filter-count').textContent = `${kat.artikel.length} Parfüms`;
            document.getElementById('grid-filter-bar').classList.add('hidden');
            return;
        }
    }
    openGridAll();
}

function openGridWithKategorie(katName) {
    const kat = alleKategorien.find(k => k.name === katName);
    if (kat) { openGrid(kat.slug); return; }
    openGridAll();
}

function openGridAll() {
    gridFilter = { geschlecht: 'alle', duftfamilie: 'alle', sort: 'name' };
    document.getElementById('grid-overlay-title').textContent = 'Alle Parfüms';

    document.querySelectorAll('#grid-filter-bar .filter-pill').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('#grid-filter-bar .filter-pill[data-value="alle"]').forEach(p => p.classList.add('active'));
    document.querySelector('#filter-sort .filter-pill[data-value="name"]').classList.add('active');

    const allArticles = alleKategorien.flatMap(k => k.artikel);
    const familien = [...new Set(allArticles.map(a => (a.duftfamilie || '').split(' ')[0]).filter(Boolean))].sort((a,b) => a.localeCompare(b,'de'));
    const duftContainer = document.getElementById('filter-duftfamilie');
    duftContainer.innerHTML = '<button class="filter-pill active" data-value="alle" onclick="setFilter(\'duftfamilie\',\'alle\',this)">Alle</button>';
    familien.forEach(f => {
        const btn = document.createElement('button');
        btn.className = 'filter-pill';
        btn.dataset.value = f;
        btn.textContent = f;
        btn.onclick = function() { setFilter('duftfamilie', f, this); };
        duftContainer.appendChild(btn);
    });

    document.getElementById('grid-filter-bar').classList.remove('hidden');
    const overlay = document.getElementById('grid-overlay');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const inner = document.getElementById('grid-overlay-inner');
    inner.style.transition = 'none';
    inner.style.transform  = 'translateY(100%)';
    inner.getBoundingClientRect();
    inner.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1)';
    inner.style.transform  = 'translateY(0)';

    applyGridFilter();
}

function setFilter(type, value, btn) {
    gridFilter[type] = value;
    const group = btn.closest('.filter-pills');
    group.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    applyGridFilter();
}

function applyGridFilter() {
    let items = alleKategorien.flatMap(k => k.artikel.map(a => ({ ...a, _katSlug: k.slug })));

    if (gridFilter.geschlecht !== 'alle')
        items = items.filter(a => a.geschlecht === gridFilter.geschlecht);
    if (gridFilter.duftfamilie !== 'alle')
        items = items.filter(a => (a.duftfamilie || '').startsWith(gridFilter.duftfamilie));

    const seen = new Set();
    items = items.filter(a => { if (seen.has(a.id)) return false; seen.add(a.id); return true; });

    switch (gridFilter.sort) {
        case 'name':       items.sort((a,b) => a.name.localeCompare(b.name, 'de')); break;
        case 'marke':      items.sort((a,b) => a.marke.localeCompare(b.marke, 'de') || a.name.localeCompare(b.name, 'de')); break;
        case 'preis-asc':  items.sort((a,b) => a.preis - b.preis); break;
        case 'preis-desc': items.sort((a,b) => b.preis - a.preis); break;
    }

    const grid = document.getElementById('grid-overlay-items');
    grid.innerHTML = '';
    items.forEach(a => grid.appendChild(erstelleKarte(a, a._katSlug)));
    document.getElementById('filter-count').textContent = `${items.length} Parfüm${items.length !== 1 ? 's' : ''}`;

    // Update title based on active filter
    const titleEl = document.getElementById('grid-overlay-title');
    if (gridFilter.duftfamilie !== 'alle') {
        titleEl.textContent = gridFilter.duftfamilie;
    } else if (gridFilter.geschlecht !== 'alle') {
        titleEl.textContent = gridFilter.geschlecht;
    } else {
        titleEl.textContent = 'Alle Parfüms';
    }
}

function closeGrid() {
    const overlay = document.getElementById('grid-overlay');
    const inner   = document.getElementById('grid-overlay-inner');
    inner.style.transition = 'transform 0.3s var(--ease)';
    inner.style.transform  = 'translateY(100%)';
    setTimeout(() => {
        overlay.classList.add('hidden');
        inner.style.transition = '';
        inner.style.transform  = '';
        document.body.style.overflow = '';
        document.getElementById('grid-overlay-items').innerHTML = '';
    }, 300);
}
