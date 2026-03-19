// ── KARTE STATE ───────────────────────────────────────────────
const karteState = {}; // itemId → { farbe, groesse, menge, groessenTyp }
const GROESSEN_MAP = {
    kleidung:        ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    schuhe:          ['37','38','39','40','41','42','43','44','45','46','47','48'],
    einheitsgroesse: ['One Size']
};

// ── ALLES RENDERN ─────────────────────────────────────────────
function renderAlles() {
    const container = document.getElementById('kategorien-container');

    alleKategorien.forEach((kat, index) => {
        container.appendChild(erstelleKatSektion(kat));

        if (index === 0 && alleKategorien[1])
            container.appendChild(erstelleHighlight(alleKategorien[0], alleKategorien[1]));

        if (index === 2 && alleKategorien[3])
            container.appendChild(erstelleHighlight(alleKategorien[2], alleKategorien[3]));

        if (index === 4)
            container.appendChild(erstelleWideHighlight(alleKategorien[4]));
    });

    setTimeout(() => {
        const revealEls = document.querySelectorAll('.kat-sektion, .accordion-section, .wide-highlight-section');
        revealEls.forEach(el => {
            el.style.opacity    = '0';
            el.style.transform  = 'translateY(40px)';
            el.style.transition = 'none';
            observer.observe(el);
        });

        // Karten innerhalb der Slider verstecken
        document.querySelectorAll('.slider-track .produkt-karte, .slider-track .more-karte').forEach(card => {
            card.style.opacity    = '0';
            card.style.transform  = 'translateY(30px)';
            card.style.transition = 'none';
        });
    }, 100);
}

// ── KATEGORIE SEKTION ─────────────────────────────────────────
function erstelleKatSektion(kat) {
    const sektion = document.createElement('section');
    sektion.className = 'kat-sektion';
    sektion.id        = `kat-${kat.slug}`;

    const header = document.createElement('div');
    header.className = 'kat-header';
    header.innerHTML = `
        <h2 class="kat-titel">${escapeHtml(kat.name)}</h2>
        <span class="show-all-link" onclick="openGrid('${kat.slug}')">Alle anzeigen ›</span>
    `;

    const outer = document.createElement('div');
    outer.className = 'slider-outer';

    const track = document.createElement('div');
    track.className = 'slider-track';
    track.id        = `track-${kat.slug}`;

    kat.artikel.forEach(item => {
        aktiveFarben[item.id] = 0;
        track.appendChild(erstelleKarte(item, kat.slug));
    });

    // „..." Mehr-Karte
    const more = document.createElement('div');
    more.className = 'more-karte';
    more.onclick   = () => openGrid(kat.slug);
    more.innerHTML = `
        <div class="more-karte-bild">
            <div class="more-dots">
                <div class="more-dot"></div>
                <div class="more-dot"></div>
                <div class="more-dot"></div>
            </div>
        </div>
        <span class="more-karte-label">Alle ${escapeHtml(kat.name)}<br>anzeigen</span>
    `;
    track.appendChild(more);

    // Pfeile
    const arrowsRow = document.createElement('div');
    arrowsRow.className = 'slider-arrows-row';
    arrowsRow.innerHTML = `
        <button class="arrow-btn" onclick="slide('${kat.slug}', -1)" aria-label="Zurück">
            <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
                <path d="M8 1L1 7.5L8 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
        <button class="arrow-btn" onclick="slide('${kat.slug}', 1)" aria-label="Weiter">
            <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
                <path d="M1 1l7 6.5L1 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
    `;

    outer.appendChild(track);
    sektion.appendChild(header);
    sektion.appendChild(outer);
    sektion.appendChild(arrowsRow);
    return sektion;
}

// ── PRODUKT KARTE ─────────────────────────────────────────────
function erstelleKarte(item, katSlug) {
    const aktivFarbe = item.farben[0];
    const karte = document.createElement('div');
    karte.className = 'produkt-karte';

    if (!karteState[item.id]) karteState[item.id] = { farbe: null, groesse: null, menge: 1, groessenTyp: item.groessen_typ || 'kleidung' };

    const farbpunkte = item.farben.map((f, i) => `
        <div class="farb-dot ${i === 0 ? 'active' : ''}"
             style="background:${safeColor(f)}"
             onclick="farbWechsel(event,${item.id},${i},'${item.farben.join('|')}')"
             title="Farbe ${i + 1}">
        </div>
    `).join('');

    karte.innerHTML = `
        <div class="karte-bild" id="bild-wrap-${item.id}">
            <div class="karte-bild-inner" style="background:${safeColor(aktivFarbe)};"></div>
        </div>
        <div class="karte-farben" id="farben-${item.id}">${farbpunkte}</div>
        <div class="karte-name">${escapeHtml(item.name)}</div>
        <div class="karte-desc">${escapeHtml(item.beschreibung)}</div>
        <div class="karte-spacer"></div>
        <div class="karte-preis">€ ${item.preis.toFixed(2)}</div>
        <div class="karte-actions">
            <div class="merge-wrap" id="merge-${item.id}">
                <div class="merge-collapsed" id="merge-collapsed-${item.id}">
                    <button class="merge-kaufen-btn" onclick="mergeExpand(${item.id})">Kaufen</button>
                </div>
                <div class="merge-expanded hidden" id="merge-expanded-${item.id}">
                    <div class="merge-pills">
                        <!-- Farbe -->
                        <div class="merge-pill-wrap" id="pill-farbe-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('farbe',${item.id})">
                                <span class="merge-pill-dot" id="pill-farbe-dot-${item.id}"></span>
                                <span class="merge-pill-label" id="pill-farbe-label-${item.id}">Farbe</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-farbe-${item.id}">
                                ${item.farben.map((f, i) => `
                                    <div class="merge-farb-opt" style="background:${safeColor(f)}"
                                         onclick="waehleFarbe(${item.id},${i},'${item.farben.join('|')}')">
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <!-- Größe -->
                        <div class="merge-pill-wrap" id="pill-groesse-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('groesse',${item.id})">
                                <span class="merge-pill-label" id="pill-groesse-label-${item.id}">Größe</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-groesse-${item.id}">
                                ${(GROESSEN_MAP[item.groessen_typ] || ['One Size']).map(g => `
                                    <button class="merge-groesse-opt" onclick="waehleGroesse(${item.id},'${g}')">${g}</button>
                                `).join('')}
                            </div>
                        </div>
                        <!-- Menge -->
                        <div class="merge-pill-wrap" id="pill-menge-${item.id}">
                            <div class="merge-pill merge-pill-menge">
                                <button class="menge-minus" onclick="aenderMenge(${item.id},-1)">−</button>
                                <span class="merge-pill-label" id="pill-menge-label-${item.id}">1</span>
                                <button class="menge-plus" onclick="aenderMenge(${item.id},+1)">+</button>
                            </div>
                        </div>
                        <!-- Warenkorb -->
                        <button class="merge-cart-btn merge-cart-btn-disabled" id="merge-cart-btn-${item.id}"
                                onclick="mergeKaufen(${item.id})">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M1 1h2l2.4 7.4a1 1 0 00.96.6h6.28a1 1 0 00.96-.74l1.2-4.26H4"
                                      stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                                <circle cx="6.5" cy="13.5" r="1" fill="currentColor"/>
                                <circle cx="12.5" cy="13.5" r="1" fill="currentColor"/>
                            </svg>
                        </button>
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

// ── FARBWECHSEL ───────────────────────────────────────────────
function farbWechsel(e, itemId, index, farbenStr) {
    e.stopPropagation();
    aktiveFarben[itemId] = index;
    const neueFarbe = farbenStr.split('|')[index];
    const bildWrap  = document.getElementById(`bild-wrap-${itemId}`);
    const inner = bildWrap?.querySelector('.karte-bild-inner');
    if (inner) inner.style.background = neueFarbe;
    document.querySelectorAll(`#farben-${itemId} .farb-dot`)
        .forEach((d, i) => d.classList.toggle('active', i === index));
}

// ── MERGE ANIMATION ───────────────────────────────────────────
function mergeExpand(itemId) {
    const collapsed = document.getElementById(`merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`merge-expanded-${itemId}`);

    if (!karteState[itemId]) {
        karteState[itemId] = { farbe: null, groesse: null, menge: 1, groessenTyp: 'kleidung' };
    } else {
        karteState[itemId].menge = 1;
    }
    if (karteState[itemId].groessenTyp === 'einheitsgroesse') {
        karteState[itemId].groesse = 'One Size';
    }

    document.getElementById(`pill-farbe-label-${itemId}`).textContent  = karteState[itemId].farbe   ? '' : 'Farbe';
    document.getElementById(`pill-groesse-label-${itemId}`).textContent = karteState[itemId].groesse || 'Größe';
    document.getElementById(`pill-menge-label-${itemId}`).textContent   = '1';
    if (karteState[itemId].farbe)
        document.getElementById(`pill-farbe-dot-${itemId}`).style.background = karteState[itemId].farbe;
    updateCartBtn(itemId);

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

function mergeCollapse(itemId) {
    const collapsed = document.getElementById(`merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`merge-expanded-${itemId}`);
    closeAllMergePopups(itemId);

    const cartBtn = document.getElementById(`merge-cart-btn-${itemId}`);
    if (cartBtn) {
        cartBtn.style.background  = '';
        cartBtn.style.borderColor = '';
        cartBtn.classList.remove('merge-cart-btn-aktiv');
        cartBtn.classList.add('merge-cart-btn-disabled');
        cartBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M1 1h2l2.4 7.4a1 1 0 00.96.6h6.28a1 1 0 00.96-.74l1.2-4.26H4"
                  stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="6.5" cy="13.5" r="1" fill="currentColor"/>
            <circle cx="12.5" cy="13.5" r="1" fill="currentColor"/>
        </svg>`;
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

// ── MERGE POPUPS ─────────────────────────────────────────────
function toggleMergePopup(typ, itemId) {
    const popup    = document.getElementById(`popup-${typ}-${itemId}`);
    const isHidden = popup.classList.contains('hidden');
    closeAllMergePopups(itemId);
    if (isHidden) popup.classList.remove('hidden');
}

function closeAllMergePopups(itemId) {
    ['farbe', 'groesse'].forEach(typ => {
        const p = document.getElementById(`popup-${typ}-${itemId}`);
        if (p) p.classList.add('hidden');
    });
}

function waehleFarbe(itemId, index, farbenStr) {
    const farbe = farbenStr.split('|')[index];
    karteState[itemId].farbe = farbe;
    document.getElementById(`pill-farbe-dot-${itemId}`).style.background = farbe;
    document.getElementById(`pill-farbe-label-${itemId}`).textContent     = '';
    aktiveFarben[itemId] = index;
    const bw = document.getElementById(`bild-wrap-${itemId}`);
    const bwInner = bw?.querySelector('.karte-bild-inner');
    if (bwInner) bwInner.style.background = farbe;
    closeAllMergePopups(itemId);
    if (karteState[itemId].groessenTyp === 'einheitsgroesse') {
        karteState[itemId].groesse = 'One Size';
        document.getElementById(`pill-groesse-label-${itemId}`).textContent = 'One Size';
        const popup = document.getElementById(`popup-groesse-${itemId}`);
        if (popup) popup.querySelectorAll('.merge-groesse-opt')
            .forEach(btn => btn.classList.add('aktiv'));
    }
    updateCartBtn(itemId);
}

function waehleGroesse(itemId, groesse) {
    karteState[itemId].groesse = groesse;
    document.getElementById(`pill-groesse-label-${itemId}`).textContent = groesse;
    document.getElementById(`popup-groesse-${itemId}`)
        .querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent === groesse));
    closeAllMergePopups(itemId);
    updateCartBtn(itemId);
}

function aenderMenge(itemId, delta) {
    const state = karteState[itemId];
    state.menge = Math.max(1, Math.min(10, (state.menge || 1) + delta));
    document.getElementById(`pill-menge-label-${itemId}`).textContent = state.menge;
}

function updateCartBtn(itemId) {
    const state  = karteState[itemId];
    const btn    = document.getElementById(`merge-cart-btn-${itemId}`);
    if (!btn) return;
    const bereit = !!(state.farbe && state.groesse);
    btn.classList.toggle('merge-cart-btn-aktiv',    bereit);
    btn.classList.toggle('merge-cart-btn-disabled', !bereit);
}

async function mergeKaufen(itemId) {
    let artikel = null;
    for (const kat of alleKategorien) {
        artikel = kat.artikel.find(a => a.id === itemId);
        if (artikel) break;
    }
    if (!artikel) { console.warn('mergeKaufen: Artikel nicht gefunden', itemId); return; }

    const state = karteState[itemId];
    if (!state?.farbe || !state?.groesse) { console.warn('mergeKaufen: Farbe/Größe fehlt', state); return; }

    const variante = artikel.varianten.find(v => v.farbe === state.farbe && v.groesse === state.groesse);
    if (!variante) { console.warn('mergeKaufen: Variante nicht gefunden', { farbe: state.farbe, groesse: state.groesse, varianten: artikel.varianten.length }); return; }

    const cartBtn = document.getElementById(`merge-cart-btn-${itemId}`);

    if (cartBtn) {
        cartBtn.style.background  = '#34C759';
        cartBtn.style.borderColor = '#34C759';
        cartBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7l4 4 6-6" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    }

    try {
        const res = await fetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: variante.id, menge: state.menge })
        });
        const data = await res.json();
        console.log('Warenkorb Antwort:', data);
    } catch (err) {
        console.error('Warenkorb Fehler:', err);
    }

    const btn = document.getElementById('cart-btn');
    if (btn) { btn.style.transform = 'scale(1.25)'; setTimeout(() => btn.style.transform = '', 200); }

    const gt = state.groessenTyp || 'kleidung';
    karteState[itemId] = { farbe: null, groesse: null, menge: 1, groessenTyp: gt };
    setTimeout(() => mergeCollapse(itemId), 650);
    await ladeWarenkorb();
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

    // Snap während der Animation deaktivieren, sonst springt der Browser
    el.style.scrollSnapType = 'none';

    const t0 = performance.now();
    function step(now) {
        const p    = Math.min((now - t0) / dauer, 1);
        const ease = 1 - Math.pow(1 - p, 4.5);
        el.scrollLeft = start + distanz * ease;
        if (p < 1) {
            requestAnimationFrame(step);
        } else {
            // Snap nach der Animation wieder aktivieren
            el.style.scrollSnapType = 'x mandatory';
        }
    }
    requestAnimationFrame(step);
}

// ── GRID OVERLAY ─────────────────────────────────────────────
function openGrid(slug) {
    const kat = alleKategorien.find(k => k.slug === slug);
    if (!kat) return;
    document.getElementById('grid-overlay-title').textContent = kat.name;
    const grid = document.getElementById('grid-overlay-items');
    grid.innerHTML = '';
    kat.artikel.forEach(item => grid.appendChild(erstelleKarte(item, kat.slug)));
    const overlay = document.getElementById('grid-overlay');
    overlay.classList.remove('hidden');
    overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
}

function closeGrid() {
    const overlay = document.getElementById('grid-overlay');
    overlay.classList.add('hidden');
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    document.getElementById('grid-overlay-items').innerHTML = '';
}

// ── ACCORDION HIGHLIGHT ───────────────────────────────────────
function erstelleHighlight(kat1, kat2) {
    const section = document.createElement('section');
    section.className = 'accordion-section';

    const wrapper = document.createElement('div');
    wrapper.className = 'accordion-wrapper';

    const left  = document.createElement('div');
    left.className = 'accordion-left';

    const right = document.createElement('div');
    right.className = 'accordion-right';

    const alleItems = [
        ...kat1.artikel.slice(0, 3).map(a => ({ ...a, katName: kat1.name, katSlug: kat1.slug })),
        ...kat2.artikel.slice(0, 3).map(a => ({ ...a, katName: kat2.name, katSlug: kat2.slug })),
    ];

    alleItems.forEach((item, i) => {
        const eintrag = document.createElement('div');
        eintrag.className = 'accordion-item' + (i === 0 ? ' offen' : '');
        eintrag.innerHTML = `
            <div class="accordion-item-header">
                <div class="accordion-item-meta">${escapeHtml(item.katName)}</div>
                <div class="accordion-item-name">${escapeHtml(item.name)}</div>
                <svg class="accordion-chevron" width="12" height="7" viewBox="0 0 12 7" fill="none">
                    <path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <div class="accordion-item-body">
                <p class="accordion-item-text">${escapeHtml(item.beschreibung)}</p>
                <div class="accordion-farben">
                    ${item.farben.map(f => `<div class="accordion-farbdot" style="background:${safeColor(f)}"></div>`).join('')}
                </div>
                <span class="accordion-link" onclick="openGrid('${item.katSlug}')">Alle ${item.katName} anzeigen ›</span>
            </div>
        `;

        eintrag.querySelector('.accordion-item-header').addEventListener('click', () => {
            if (eintrag.classList.contains('offen')) return;
            left.querySelectorAll('.accordion-item.offen').forEach(el => el.classList.remove('offen'));
            setTimeout(() => {
                eintrag.classList.add('offen');
                renderAccordionVisual(right, alleItems[i]);
            }, 350);
        });

        left.appendChild(eintrag);
    });

    // Feste Struktur – kein innerHTML-Swap beim Wechsel
    right.innerHTML = `
        <div class="acc-visual-name"></div>
        <div class="acc-visual-preis"></div>
    `;
    right.style.cssText = 'border-radius:22px;overflow:hidden;';
    renderAccordionVisual(right, alleItems[0]);

    wrapper.appendChild(left);
    wrapper.appendChild(right);
    section.appendChild(wrapper);
    return section;
}

function renderAccordionVisual(container, aktivItem) {
    container.style.transition = 'background 0.4s ease, opacity 0.2s ease';
    container.style.opacity    = '0.7';
    container.style.background = safeColor(aktivItem.farben[0]);

    const nameEl  = container.querySelector('.acc-visual-name');
    const preisEl = container.querySelector('.acc-visual-preis');
    if (nameEl)  nameEl.textContent  = aktivItem.name;
    if (preisEl) preisEl.textContent = `€ ${aktivItem.preis.toFixed(2)}`;

    requestAnimationFrame(() => { container.style.opacity = '1'; });
}

// ── WIDE HIGHLIGHT ────────────────────────────────────────────
function erstelleWideHighlight(kat) {
    if (!kat) return document.createElement('div');
    const section    = document.createElement('div');
    section.className = 'wide-highlight-section';
    const heights    = ['65%', '85%', '100%', '80%', '60%'];
    const shapesHTML = kat.artikel.slice(0, 5).map((item, i) =>
        `<div class="wide-hl-shape" style="height:${heights[i]};background:${safeColor(item.farben[0])};"></div>`
    ).join('');
    section.innerHTML = `
        <div class="wide-highlight-card"
             style="background:${kat.slug === 'jacken' ? '#F0EEF5' : (kat.highlight_farbe || '#E8F0F5')};"
             onclick="openGrid('${kat.slug}')">
            <div class="wide-hl-content">
                <div class="wide-hl-eyebrow">${escapeHtml(kat.name)}</div>
                <h2 class="wide-hl-title">${escapeHtml(kat.highlight_titel || kat.name)}</h2>
                <p class="wide-hl-text">${escapeHtml(kat.highlight_text || '')}</p>
                <span class="wide-hl-link">Alle anzeigen ›</span>
            </div>
            <div class="wide-hl-visual">${shapesHTML}</div>
        </div>
    `;
    return section;
}