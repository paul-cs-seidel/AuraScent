// @ts-check
/// <reference path="frontend.d.ts" />

// ── MODAL MERGE BUY SYSTEM ────────────────────────────────────

/** @param {string} [_ctx] @returns {string} */
function _mergePrefix(_ctx) { return 'm-'; }
/** @param {string} [_ctx] @returns {Record<number, MergeState>} */
function _mergeState(_ctx)  { return modalKarteState; }

/**
 * @param {string} ctx
 * @param {number} itemId
 */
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

/**
 * @param {string} ctx
 * @param {number} itemId
 */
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

/**
 * @param {string} ctx
 * @param {string} typ
 * @param {number} itemId
 */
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

/**
 * @param {string} ctx
 * @param {number} itemId
 * @param {string} konz
 */
function _mergeWaehleKonz(ctx, itemId, konz) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    state[itemId].konzentration = konz;
    state[itemId].ml = null;
    document.getElementById(`${p}pill-konz-label-${itemId}`).textContent = konzKurz(konz);
    document.getElementById(`${p}pill-ml-label-${itemId}`).textContent   = 'ml';

    updateModalBild(itemId, konz);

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

    const mlVarianten = artikel.varianten
        .filter(v => v.konzentration === state[itemId].konzentration);

    const popup = document.getElementById(`${p}popup-ml-${itemId}`);
    if (!popup) return;
    popup.innerHTML = mlVarianten.map(v => {
        const verfuegbar = v.verfuegbar ?? v.bestand;
        const disabled = verfuegbar <= 0;
        return `<button class="merge-groesse-opt${disabled ? ' merge-opt-disabled' : ''}" data-ml="${v.ml}"${disabled ? ' disabled title="Nicht verfügbar"' : ''}>${v.ml}${disabled ? ' ✕' : ''}</button>`;
    }).join('');
    popup.querySelectorAll('.merge-groesse-opt:not(.merge-opt-disabled)').forEach(btn => {
        btn.addEventListener('click', () => _mergeWaehleMl(ctx, itemId, btn.dataset.ml));
    });
}

/**
 * @param {string} ctx
 * @param {number} itemId
 * @param {string} ml
 */
function _mergeWaehleMl(ctx, itemId, ml) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    state[itemId].ml = ml;

    // Menge auf verfügbaren Bestand begrenzen
    const artikel = findeArtikel(itemId);
    if (artikel && state[itemId].konzentration) {
        const v = artikel.varianten.find(v => v.konzentration === state[itemId].konzentration && v.ml === ml);
        if (v) {
            const maxMenge = v.verfuegbar ?? v.bestand;
            state[itemId].menge = Math.min(state[itemId].menge || 1, Math.max(1, maxMenge));
        }
    }

    document.getElementById(`${p}pill-ml-label-${itemId}`).textContent = ml;
    document.getElementById(`${p}pill-menge-label-${itemId}`).textContent = String(state[itemId].menge);
    document.getElementById(`${p}popup-ml-${itemId}`)
        .querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent === ml));
    _mergeClosePopups(ctx, itemId);
    _mergeUpdateCartBtn(ctx, itemId);
}

/**
 * @param {string} ctx
 * @param {number} itemId
 * @param {number} delta
 */
function _mergeAenderMenge(ctx, itemId, delta) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const artikel = findeArtikel(itemId);
    // Max = verfügbarer Bestand der gewählten Variante
    let maxMenge = 10;
    if (artikel && state[itemId].konzentration && state[itemId].ml) {
        const v = artikel.varianten.find(v => v.konzentration === state[itemId].konzentration && v.ml === state[itemId].ml);
        if (v) maxMenge = v.verfuegbar ?? v.bestand;
    }
    state[itemId].menge = Math.max(1, Math.min(maxMenge, (state[itemId].menge || 1) + delta));
    document.getElementById(`${p}pill-menge-label-${itemId}`).textContent = String(state[itemId].menge);
}

function _mergeUpdateCartBtn(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const btn = document.getElementById(`${p}merge-cart-btn-${itemId}`);
    if (!btn) return;
    const artikel = findeArtikel(itemId);
    let verfuegbar = true;
    if (artikel && state[itemId].konzentration && state[itemId].ml) {
        const v = artikel.varianten.find(v => v.konzentration === state[itemId].konzentration && v.ml === state[itemId].ml);
        if (v && (v.verfuegbar ?? v.bestand) <= 0) verfuegbar = false;
    }
    const bereit = !!(state[itemId].konzentration && state[itemId].ml && verfuegbar);
    btn.classList.toggle('merge-cart-btn-aktiv',    bereit);
    btn.classList.toggle('merge-cart-btn-disabled', !bereit);
    // Stock-Hinweis
    const hinweisId = `${p}stock-hinweis-${itemId}`;
    let hinweis = document.getElementById(hinweisId);
    if (!verfuegbar && state[itemId].konzentration && state[itemId].ml) {
        if (!hinweis) {
            hinweis = document.createElement('div');
            hinweis.id = hinweisId;
            hinweis.className = 'merge-stock-hinweis';
            hinweis.textContent = 'Momentan nicht verfügbar';
            btn.parentElement?.appendChild(hinweis);
        }
        hinweis.classList.remove('hidden');
    } else if (hinweis) {
        hinweis.classList.add('hidden');
    }
}

/**
 * @param {string} ctx
 * @param {number} itemId
 */
async function _mergeKaufen(ctx, itemId) {
    const p = _mergePrefix(ctx);
    const state = _mergeState(ctx);
    const artikel = findeArtikel(itemId);
    if (!artikel) return;

    if (!state[itemId]?.konzentration || !state[itemId]?.ml) return;

    const variante = artikel.varianten.find(v =>
        v.konzentration === state[itemId].konzentration && v.ml === state[itemId].ml);
    if (!variante) return;

    // Prüfe ob verfügbar
    if ((variante.verfuegbar ?? variante.bestand) <= 0) return;

    const cartBtn = document.getElementById(`${p}merge-cart-btn-${itemId}`);

    try {
        await apiFetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: variante.id, menge: state[itemId].menge })
        });
        if (cartBtn) {
            cartBtn.style.background  = '#34C759';
            cartBtn.style.borderColor = '#34C759';
            cartBtn.innerHTML = ICON_CHECK;
        }
    } catch (err) {
        console.error('Warenkorb Fehler:', err);
        if (cartBtn) {
            cartBtn.style.background  = '#FF3B30';
            cartBtn.style.borderColor = '#FF3B30';
            setTimeout(() => { cartBtn.style.background = ''; cartBtn.style.borderColor = ''; _mergeUpdateCartBtn(ctx, itemId); }, 1500);
        }
        if (err.body?.fehler) showAlert(err.body.fehler, { type: 'warn' });
        return;
    }

    const navBtn = document.getElementById('cart-btn');
    if (navBtn) { navBtn.style.transform = 'scale(1.25)'; setTimeout(() => navBtn.style.transform = '', 200); }

    state[itemId] = { konzentration: null, ml: null, menge: 1 };
    const collapseFn = modalCollapse;
    setTimeout(() => collapseFn(itemId), 650);
    await ladeWarenkorb();
}

// ── CARD API ───────────────────────────────────────────────────
function mergeExpand(itemId)                { openProduktModal(itemId); }

// ── MODAL MERGE API ────────────────────────────────────────────
function modalExpand(itemId)                    { _mergeExpand('modal', itemId); }
function modalCollapse(itemId)                  { _mergeCollapse('modal', itemId); }
function modalTogglePopup(typ, itemId)          { _mergeTogglePopup('modal', typ, itemId); }
function modalWaehleKonzentration(itemId, konz) { _mergeWaehleKonz('modal', itemId, konz); }
function modalWaehleMl(itemId, ml)              { _mergeWaehleMl('modal', itemId, ml); }
function modalAenderMenge(itemId, delta)        { _mergeAenderMenge('modal', itemId, delta); }
async function modalKaufen(itemId)              { await _mergeKaufen('modal', itemId); }

// ── PRODUKT KARTE ─────────────────────────────────────────────
/**
 * @param {Artikel} item
 * @param {string} katSlug
 * @returns {HTMLDivElement}
 */
function erstelleKarte(item, katSlug) {
    const karte = document.createElement('div');
    karte.className = 'produkt-karte';

    // Prüfe ob alle Varianten ausverkauft sind
    const alleAusverkauft = (item.varianten || []).every(v => (v.verfuegbar ?? v.bestand) <= 0);

    const konzPills = (item.konzentrationen || []).map((k, i) => `
        <span class="konz-pill ${i === 0 ? 'active' : ''}"
              onclick="konzWechsel(event,${item.id},${i})"
              title="${escapeHtml(k)}">
            ${escapeHtml(konzKurz(k))}
        </span>
    `).join('');

    // Use first concentration's description if available
    const ersteKonz = item.konzentrationen?.[0];
    const kdBeschreibung = ersteKonz && item.konz_details?.[ersteKonz]?.beschreibung
        ? item.konz_details[ersteKonz].beschreibung
        : (item.beschreibung || '');

    karte.innerHTML = `
        <div class="karte-bild" id="bild-wrap-${item.id}">
            <div class="karte-bild-inner">
                ${item.bild_url ? `<img src="${escapeHtml(item.bild_url)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display=''">` : ''}
                <span class="karte-placeholder" ${item.bild_url ? 'style="display:none"' : ''}>${escapeHtml(item.name)}</span>
                <span class="karte-marke">${escapeHtml(item.marke || '')}</span>
                ${alleAusverkauft ? '<span class="karte-ausverkauft">Nicht verfügbar</span>' : ''}
            </div>
            <button class="karte-plus-btn" onclick="event.stopPropagation();openProduktModal(${item.id})" title="Details">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </button>
        </div>
        <div class="karte-konz" id="konz-${item.id}">${konzPills}</div>
        <div class="karte-name">${escapeHtml(item.name)}</div>
        <div class="karte-desc" id="desc-${item.id}">${escapeHtml(kdBeschreibung)}</div>
        <div class="karte-spacer"></div>
        <div class="karte-preis" id="preis-${item.id}">ab € ${item.preis.toFixed(2)}</div>
        <div class="karte-actions">
            ${alleAusverkauft
                ? '<button class="merge-kaufen-btn merge-kaufen-btn-disabled" disabled>Nicht verfügbar</button>'
                : `<button class="merge-kaufen-btn" onclick="mergeExpand(${item.id})">Kaufen</button>`}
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
    const kd = artikel.konz_details?.[konzentration];
    const bildUrl = kd?.bild_url
        || artikel.varianten.find(v => v.konzentration === konzentration && v.bild_url)?.bild_url
        || artikel.bild_url;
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

    // Update card description from konz_details
    const kd = artikel.konz_details?.[sel];
    const descEl = document.getElementById(`desc-${itemId}`);
    if (descEl) descEl.textContent = kd?.beschreibung || artikel.beschreibung || '';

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
    closeDetailSheets();
    gridFilter = { geschlecht: 'alle', duftfamilie: 'alle', sort: 'name' };
    document.getElementById('grid-overlay-title').textContent = 'Alle Parfüms';

    // Reset dropdowns
    document.getElementById('filter-geschlecht').value = 'alle';
    document.getElementById('filter-sort').value = 'name';

    // Populate duftfamilie dropdown dynamically
    const allArticles = alleKategorien.flatMap(k => k.artikel);
    const familien = [...new Set(allArticles.map(a => (a.duftfamilie || '').split(' ')[0]).filter(Boolean))].sort((a,b) => a.localeCompare(b,'de'));
    const duftSelect = document.getElementById('filter-duftfamilie');
    duftSelect.innerHTML = '<option value="alle">Duftfamilie</option>';
    familien.forEach(f => {
        const opt = document.createElement('option');
        opt.value = f;
        opt.textContent = f;
        duftSelect.appendChild(opt);
    });

    document.getElementById('grid-filter-bar').classList.remove('hidden');
    const overlay = document.getElementById('grid-overlay');
    overlay.classList.remove('hidden');
    overlay.style.transition = '';
    overlay.style.background = '';
    showSheet('grid-overlay-inner', null);

    applyGridFilter();
    document.querySelector('.grid-overlay-scroll').scrollTop = 0;
}

function setDropdownFilter(type, value) {
    gridFilter[type] = value;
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
    hideSheet('grid-overlay-inner', null, {
        onHidden: () => {
            document.getElementById('grid-overlay').classList.add('hidden');
            document.getElementById('grid-overlay-items').innerHTML = '';
        }
    });
}
