// ── KARTE STATE ───────────────────────────────────────────────
const karteState = {}; // itemId → { konzentration, ml, menge }

function konzKurz(k) {
    const map = {
        'Eau de Cologne': 'EdC', 'Eau de Toilette': 'EdT',
        'Eau de Parfum': 'EdP', 'Parfum': 'Parfum',
        'Elixir': 'Elixir', 'Extrait': 'Extrait'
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

// ── HIGHLIGHT SLIDESHOW ────────────────────────────────────────
const slideshowData = [
    {
        name: 'Burberry Hero',
        marke: 'Burberry',
        beschreibung: 'Burberrys Vision von modernem Heldentum fordert traditionelle Stereotypen heraus. Hero verbindet Stärke und Subtilität, Kraft und Empfindlichkeit zu einem fesselnden Duft voller Gegensätze.',
        kopf: 'Bergamotte-Essenz',
        herz: 'Zedernholz-Trio aus Virginia, Atlas & Himalaya',
        basis: 'Schwarzer Pfeffer, Wacholder',
        bild: '/images/slideshow/burberry-hero.jpg',
        farbe: '#F3EDE8'
    },
    {
        name: "Terre d'Hermès",
        marke: 'Hermès',
        beschreibung: 'Eine Verbindung aus Erde und Himmel – mineralisch, holzig und einzigartig. Terre d\'Hermès ist eine Hommage an die Rohstoffe der Natur, an den Mann, der festen Boden unter den Füßen hat.',
        kopf: 'Grapefruit, Orange',
        herz: 'Pfeffer, Geranium, Patchouli',
        basis: 'Vetiver, Benzoe, Zedernholz',
        bild: '/images/slideshow/terre-dhermes.webp',
        farbe: '#F5EDE0'
    },
    {
        name: 'Paradoxe Le Parfum',
        marke: 'Prada',
        beschreibung: 'Pradas radikale Neuinterpretation des Gourmand-Dufts. Eine süchtig machende Intensität aus unerwarteten Noten – sinnliche Blüten treffen auf gesalzene Pistazie und cremiges Sandelholz.',
        kopf: 'Neroliöl, Orangenblüten-Absolut',
        herz: 'Gesalzener Pistazienakkord',
        basis: 'Cremiger Sandelholzakkord',
        bild: '/images/slideshow/prada-paradoxe.jpg',
        farbe: '#EDF8F0'
    },
    {
        name: 'Oud Wood',
        marke: 'Tom Ford',
        beschreibung: 'Tom Ford verwendet seltene Oud-Noten, um die Sinne mit dunkler, erdiger Sinnlichkeit zu überwältigen. Exotisches Rosenholz und Kardamom bereiten den Weg für eine rauchige, kostbare Komposition.',
        kopf: 'Oud, Brasilianisches Rosenholz',
        herz: 'Kardamom, Sandelholz, Szechuan-Pfeffer',
        basis: 'Tonkabohne, Vetiver, Amber',
        bild: '/images/slideshow/oud-wood.webp',
        farbe: '#EDE8E0'
    }
];

let slideshowIndex = 0;
let slideshowTimer = null;
let slideshowPlaying = true;
let slideshowWasPlaying = false;
const slideKarteState = {};

function findeSlideshowArtikel(name, marke) {
    for (const kat of alleKategorien) {
        const a = kat.artikel.find(a => a.name === name && a.marke === marke);
        if (a) return a;
    }
    return null;
}

function slideBuyHTML(artikel) {
    const id = artikel.id;
    const konzOpts = (artikel.konzentrationen || []).map(k =>
        `<button class="merge-groesse-opt" onclick="slideWaehleKonzentration(${id},'${escapeHtml(k)}')">${escapeHtml(konzKurz(k))}</button>`
    ).join('');
    return `
        <div class="slide-preis" id="s-preis-${id}">ab € ${artikel.preis.toFixed(2)}</div>
        <div class="slide-buy">
            <div class="merge-wrap" id="s-merge-${id}">
                <div class="merge-collapsed" id="s-merge-collapsed-${id}">
                    <button class="merge-kaufen-btn" onclick="slideExpand(${id})">Kaufen</button>
                </div>
                <div class="merge-expanded hidden" id="s-merge-expanded-${id}">
                    <div class="merge-pills">
                        <div class="merge-pill-wrap" id="s-pill-konz-${id}">
                            <button class="merge-pill" onclick="slideTogglePopup('konz',${id})">
                                <span class="merge-pill-label" id="s-pill-konz-label-${id}">Konz.</span>
                            </button>
                            <div class="merge-popup hidden" id="s-popup-konz-${id}">${konzOpts}</div>
                        </div>
                        <div class="merge-pill-wrap" id="s-pill-ml-${id}">
                            <button class="merge-pill" onclick="slideTogglePopup('ml',${id})">
                                <span class="merge-pill-label" id="s-pill-ml-label-${id}">ml</span>
                            </button>
                            <div class="merge-popup hidden" id="s-popup-ml-${id}"></div>
                        </div>
                        <div class="merge-pill-wrap">
                            <div class="merge-pill merge-pill-menge">
                                <button class="menge-minus" onclick="slideAenderMenge(${id},-1)">−</button>
                                <span class="merge-pill-label" id="s-pill-menge-label-${id}">1</span>
                                <button class="menge-plus" onclick="slideAenderMenge(${id},+1)">+</button>
                            </div>
                        </div>
                        <button class="merge-cart-btn merge-cart-btn-disabled" id="s-merge-cart-btn-${id}"
                                onclick="slideMergeKaufen(${id})">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M1 1h2l2.4 7.4a1 1 0 00.96.6h6.28a1 1 0 00.96-.74l1.2-4.26H4"
                                      stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                                <circle cx="6.5" cy="13.5" r="1" fill="currentColor"/>
                                <circle cx="12.5" cy="13.5" r="1" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                    <button class="merge-close-btn" onclick="slideCollapse(${id})">✕</button>
                </div>
            </div>
        </div>
    `;
}

function slideExpand(itemId) {
    // Pause slideshow while buying
    slideshowWasPlaying = slideshowPlaying;
    if (slideshowPlaying) {
        slideshowPlaying = false;
        clearInterval(slideshowTimer);
        const btn = document.getElementById('slideshow-play');
        if (btn) {
            btn.querySelector('.play-icon').classList.remove('hidden');
            btn.querySelector('.pause-icon').classList.add('hidden');
        }
    }

    const collapsed = document.getElementById(`s-merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`s-merge-expanded-${itemId}`);

    if (!slideKarteState[itemId]) {
        slideKarteState[itemId] = { konzentration: null, ml: null, menge: 1 };
    } else {
        slideKarteState[itemId].menge = 1;
    }

    document.getElementById(`s-pill-konz-label-${itemId}`).textContent = slideKarteState[itemId].konzentration ? konzKurz(slideKarteState[itemId].konzentration) : 'Konz.';
    document.getElementById(`s-pill-ml-label-${itemId}`).textContent   = slideKarteState[itemId].ml || 'ml';
    document.getElementById(`s-pill-menge-label-${itemId}`).textContent = '1';

    if (slideKarteState[itemId].konzentration) slideUpdateMlPopup(itemId);
    slideUpdateCartBtn(itemId);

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

function slideCollapse(itemId) {
    const collapsed = document.getElementById(`s-merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`s-merge-expanded-${itemId}`);
    slideCloseAllPopups(itemId);

    const cartBtn = document.getElementById(`s-merge-cart-btn-${itemId}`);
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

    // Resume slideshow if it was playing before
    if (slideshowWasPlaying) {
        slideshowPlaying = true;
        startSlideshowTimer();
        const btn = document.getElementById('slideshow-play');
        if (btn) {
            btn.querySelector('.play-icon').classList.add('hidden');
            btn.querySelector('.pause-icon').classList.remove('hidden');
        }
    }
}

function slideTogglePopup(typ, itemId) {
    const popup = document.getElementById(`s-popup-${typ}-${itemId}`);
    const isHidden = popup.classList.contains('hidden');
    slideCloseAllPopups(itemId);
    if (isHidden) popup.classList.remove('hidden');
}

function slideCloseAllPopups(itemId) {
    ['konz', 'ml'].forEach(typ => {
        const p = document.getElementById(`s-popup-${typ}-${itemId}`);
        if (p) p.classList.add('hidden');
    });
}

function slideWaehleKonzentration(itemId, konz) {
    slideKarteState[itemId].konzentration = konz;
    slideKarteState[itemId].ml = null;
    document.getElementById(`s-pill-konz-label-${itemId}`).textContent = konzKurz(konz);
    document.getElementById(`s-pill-ml-label-${itemId}`).textContent   = 'ml';

    const popup = document.getElementById(`s-popup-konz-${itemId}`);
    if (popup) popup.querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent.trim() === konzKurz(konz)));

    slideUpdateMlPopup(itemId);
    slideCloseAllPopups(itemId);
    slideUpdateCartBtn(itemId);
}

function slideUpdateMlPopup(itemId) {
    const state   = slideKarteState[itemId];
    const artikel = findeArtikel(itemId);
    if (!artikel || !state.konzentration) return;

    const mlOptionen = artikel.varianten
        .filter(v => v.konzentration === state.konzentration)
        .map(v => v.ml);

    const popup = document.getElementById(`s-popup-ml-${itemId}`);
    if (!popup) return;
    popup.innerHTML = mlOptionen.map(ml =>
        `<button class="merge-groesse-opt" onclick="slideWaehleMl(${itemId},'${ml}')">${ml}</button>`
    ).join('');
}

function slideWaehleMl(itemId, ml) {
    slideKarteState[itemId].ml = ml;
    document.getElementById(`s-pill-ml-label-${itemId}`).textContent = ml;
    document.getElementById(`s-popup-ml-${itemId}`)
        .querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent === ml));
    slideCloseAllPopups(itemId);
    slideUpdateCartBtn(itemId);
}

function slideAenderMenge(itemId, delta) {
    const state = slideKarteState[itemId];
    state.menge = Math.max(1, Math.min(10, (state.menge || 1) + delta));
    document.getElementById(`s-pill-menge-label-${itemId}`).textContent = state.menge;
}

function slideUpdateCartBtn(itemId) {
    const state = slideKarteState[itemId];
    const btn   = document.getElementById(`s-merge-cart-btn-${itemId}`);
    if (!btn) return;
    const bereit = !!(state.konzentration && state.ml);
    btn.classList.toggle('merge-cart-btn-aktiv',    bereit);
    btn.classList.toggle('merge-cart-btn-disabled', !bereit);
}

async function slideMergeKaufen(itemId) {
    const artikel = findeArtikel(itemId);
    if (!artikel) return;

    const state = slideKarteState[itemId];
    if (!state?.konzentration || !state?.ml) return;

    const variante = artikel.varianten.find(v => v.konzentration === state.konzentration && v.ml === state.ml);
    if (!variante) return;

    const cartBtn = document.getElementById(`s-merge-cart-btn-${itemId}`);
    if (cartBtn) {
        cartBtn.style.background  = '#34C759';
        cartBtn.style.borderColor = '#34C759';
        cartBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7l4 4 6-6" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    }

    try {
        await fetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: variante.id, menge: state.menge })
        });
    } catch (err) {
        console.error('Warenkorb Fehler:', err);
    }

    const navBtn = document.getElementById('cart-btn');
    if (navBtn) { navBtn.style.transform = 'scale(1.25)'; setTimeout(() => navBtn.style.transform = '', 200); }

    slideKarteState[itemId] = { konzentration: null, ml: null, menge: 1 };
    setTimeout(() => slideCollapse(itemId), 650);
    await ladeWarenkorb();
}

function initSlideshow() {
    const track = document.getElementById('slideshow-track');
    const dots  = document.getElementById('slideshow-dots');
    if (!track || !dots) return;

    track.innerHTML = slideshowData.map((s, i) => {
        const artikel = findeSlideshowArtikel(s.name, s.marke);
        if (artikel && !slideKarteState[artikel.id]) {
            slideKarteState[artikel.id] = { konzentration: null, ml: null, menge: 1 };
        }
        const buyHTML = artikel ? slideBuyHTML(artikel) : '';

        return `
        <div class="slide" data-slide="${i}" style="--slide-bg:${s.farbe}">
            <div class="slide-card">
                <div class="slide-image"><img src="${encodeURI(s.bild)}" alt="${escapeHtml(s.name)}" loading="lazy"></div>
                <div class="slide-info">
                    <span class="slide-marke">${escapeHtml(s.marke)}</span>
                    <h2 class="slide-name">${escapeHtml(s.name)}</h2>
                    <p class="slide-desc">${escapeHtml(s.beschreibung)}</p>
                    <div class="slide-noten">
                        <div class="slide-note"><span class="note-label">Kopfnote</span><span class="note-value">${escapeHtml(s.kopf)}</span></div>
                        <div class="slide-note"><span class="note-label">Herznote</span><span class="note-value">${escapeHtml(s.herz)}</span></div>
                        <div class="slide-note"><span class="note-label">Basisnote</span><span class="note-value">${escapeHtml(s.basis)}</span></div>
                    </div>
                    ${buyHTML}
                </div>
            </div>
        </div>`;
    }).join('');

    dots.innerHTML = slideshowData.map((_, i) =>
        `<button class="slide-dot ${i === 0 ? 'dot-active' : ''}" onclick="goToSlide(${i})"></button>`
    ).join('');

    goToSlide(0);
    startSlideshowTimer();
    updatePlayIcon();
}

function goToSlide(i) {
    slideshowIndex = i;
    const track  = document.getElementById('slideshow-track');
    const slides = track.querySelectorAll('.slide');
    const dots   = document.querySelectorAll('.slide-dot');

    slides.forEach((s, idx) => {
        s.classList.remove('slide-prev', 'slide-active', 'slide-next', 'slide-far');
        if (idx === i)        s.classList.add('slide-active');
        else if (idx === i - 1 || (i === 0 && idx === slides.length - 1)) s.classList.add('slide-prev');
        else if (idx === i + 1 || (i === slides.length - 1 && idx === 0)) s.classList.add('slide-next');
        else                  s.classList.add('slide-far');
    });
    dots.forEach((d, idx) => d.classList.toggle('dot-active', idx === i));
}

function startSlideshowTimer() {
    clearInterval(slideshowTimer);
    if (!slideshowPlaying) return;
    slideshowTimer = setInterval(() => {
        goToSlide((slideshowIndex + 1) % slideshowData.length);
    }, 7000);
}

function toggleSlideshow() {
    slideshowPlaying = !slideshowPlaying;
    if (slideshowPlaying) startSlideshowTimer();
    else clearInterval(slideshowTimer);
    updatePlayIcon();
}

function updatePlayIcon() {
    const btn = document.getElementById('slideshow-play');
    if (!btn) return;
    btn.querySelector('.play-icon').classList.toggle('hidden', slideshowPlaying);
    btn.querySelector('.pause-icon').classList.toggle('hidden', !slideshowPlaying);
}

// ── ALLES RENDERN ─────────────────────────────────────────────
function renderAlles() {
    const container = document.getElementById('kategorien-container');
    initSlideshow();

    // 1) Bestseller (nur 3 Artikel)
    if (alleKategorien[0]) {
        const bsCopy = { ...alleKategorien[0], artikel: alleKategorien[0].artikel.slice(0, 7) };
        container.appendChild(erstelleKatSektion(bsCopy));
    }

    // 2) Video – Die Kunst der Parfümerie
    container.appendChild(erstelleVideoSection({
        eyebrow: 'Die Kunst der Parfümerie',
        title: 'Discover the Process',
        text: 'Von der Ernte der Rohstoffe bis zum fertigen Flakon – erlebe die Magie hinter jedem Tropfen.',
        bg: '#1A1A1A',
        videoSrc: '/videos/perfume-hero.mp4'
    }));

    // 3) Feature Cards Carousel (Duft des Monats + Gegensätze + Video)
    container.appendChild(erstelleFeatureCarousel());

    // 4) Passt perfekt Accordion
    container.appendChild(erstellePasstPerfekt());

    // 5) Newsletter
    container.appendChild(erstelleBannerSection());

    setTimeout(() => {
        const revealEls = document.querySelectorAll('.kat-sektion, .accordion-section, .wide-highlight-section, .video-section, .spotlight-section, .duo-spotlight-section, .banner-section, .slideshow-section, .feature-carousel-section, .passt-section');
        revealEls.forEach(el => {
            el.style.opacity    = '0';
            el.style.transform  = 'translateY(40px)';
            el.style.transition = 'none';
            observer.observe(el);
        });

        document.querySelectorAll('.slider-track .produkt-karte, .slider-track .more-karte').forEach(card => {
            card.style.opacity    = '0';
            card.style.transform  = 'translateY(30px)';
            card.style.transition = 'none';
        });

        // Video: Click-to-unmute Apple-style
        document.querySelectorAll('[data-video-toggle]').forEach(wrap => {
            const vid = wrap.querySelector('video');
            const hint = wrap.querySelector('.video-sound-hint');
            if (!vid) return;
            wrap.style.cursor = 'pointer';
            wrap.addEventListener('click', () => {
                vid.muted = !vid.muted;
                if (hint) hint.classList.toggle('is-muted', vid.muted);
            });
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
        track.appendChild(erstelleKarte(item, kat.slug));
    });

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
                        <!-- Konzentration -->
                        <div class="merge-pill-wrap" id="pill-konz-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('konz',${item.id})">
                                <span class="merge-pill-label" id="pill-konz-label-${item.id}">Konz.</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-konz-${item.id}">
                                ${mergeKonzOpts}
                            </div>
                        </div>
                        <!-- ml -->
                        <div class="merge-pill-wrap" id="pill-ml-${item.id}">
                            <button class="merge-pill" onclick="toggleMergePopup('ml',${item.id})">
                                <span class="merge-pill-label" id="pill-ml-label-${item.id}">ml</span>
                            </button>
                            <div class="merge-popup hidden" id="popup-ml-${item.id}"></div>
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

// ── MERGE ANIMATION ───────────────────────────────────────────
function mergeExpand(itemId) {
    const collapsed = document.getElementById(`merge-collapsed-${itemId}`);
    const expanded  = document.getElementById(`merge-expanded-${itemId}`);

    if (!karteState[itemId]) {
        karteState[itemId] = { konzentration: null, ml: null, menge: 1 };
    } else {
        karteState[itemId].menge = 1;
    }

    document.getElementById(`pill-konz-label-${itemId}`).textContent = karteState[itemId].konzentration ? konzKurz(karteState[itemId].konzentration) : 'Konz.';
    document.getElementById(`pill-ml-label-${itemId}`).textContent   = karteState[itemId].ml || 'ml';
    document.getElementById(`pill-menge-label-${itemId}`).textContent = '1';

    if (karteState[itemId].konzentration) updateMlPopup(itemId);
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
    ['konz', 'ml'].forEach(typ => {
        const p = document.getElementById(`popup-${typ}-${itemId}`);
        if (p) p.classList.add('hidden');
    });
}

function waehleKonzentration(itemId, konzentration) {
    karteState[itemId].konzentration = konzentration;
    karteState[itemId].ml = null;
    document.getElementById(`pill-konz-label-${itemId}`).textContent = konzKurz(konzentration);
    document.getElementById(`pill-ml-label-${itemId}`).textContent   = 'ml';

    updateKarteBild(itemId, konzentration);

    const popup = document.getElementById(`popup-konz-${itemId}`);
    if (popup) popup.querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent.trim() === konzKurz(konzentration)));

    updateMlPopup(itemId);
    closeAllMergePopups(itemId);
    updateCartBtn(itemId);
}

function updateMlPopup(itemId) {
    const state   = karteState[itemId];
    const artikel = findeArtikel(itemId);
    if (!artikel || !state.konzentration) return;

    const mlOptionen = artikel.varianten
        .filter(v => v.konzentration === state.konzentration)
        .map(v => v.ml);

    const popup = document.getElementById(`popup-ml-${itemId}`);
    if (!popup) return;
    popup.innerHTML = mlOptionen.map(ml =>
        `<button class="merge-groesse-opt" onclick="waehleMl(${itemId},'${ml}')">${ml}</button>`
    ).join('');
}

function waehleMl(itemId, ml) {
    karteState[itemId].ml = ml;
    document.getElementById(`pill-ml-label-${itemId}`).textContent = ml;
    document.getElementById(`popup-ml-${itemId}`)
        .querySelectorAll('.merge-groesse-opt')
        .forEach(btn => btn.classList.toggle('aktiv', btn.textContent === ml));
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
    const bereit = !!(state.konzentration && state.ml);
    btn.classList.toggle('merge-cart-btn-aktiv',    bereit);
    btn.classList.toggle('merge-cart-btn-disabled', !bereit);
}

async function mergeKaufen(itemId) {
    const artikel = findeArtikel(itemId);
    if (!artikel) return;

    const state = karteState[itemId];
    if (!state?.konzentration || !state?.ml) return;

    const variante = artikel.varianten.find(v => v.konzentration === state.konzentration && v.ml === state.ml);
    if (!variante) return;

    const cartBtn = document.getElementById(`merge-cart-btn-${itemId}`);
    if (cartBtn) {
        cartBtn.style.background  = '#34C759';
        cartBtn.style.borderColor = '#34C759';
        cartBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7l4 4 6-6" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    }

    try {
        await fetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: variante.id, menge: state.menge })
        });
    } catch (err) {
        console.error('Warenkorb Fehler:', err);
    }

    const btn = document.getElementById('cart-btn');
    if (btn) { btn.style.transform = 'scale(1.25)'; setTimeout(() => btn.style.transform = '', 200); }

    karteState[itemId] = { konzentration: null, ml: null, menge: 1 };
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

    el.style.scrollSnapType = 'none';

    const t0 = performance.now();
    function step(now) {
        const p    = Math.min((now - t0) / dauer, 1);
        const ease = 1 - Math.pow(1 - p, 4.5);
        el.scrollLeft = start + distanz * ease;
        if (p < 1) {
            requestAnimationFrame(step);
        } else {
            el.style.scrollSnapType = 'x mandatory';
        }
    }
    requestAnimationFrame(step);
}

// ── GRID OVERLAY ─────────────────────────────────────────────
let gridFilter = { geschlecht: 'alle', duftfamilie: 'alle', sort: 'name' };
let gridAllMode = false;

function openGrid(slug) {
    openGridAll();
}

function openGridWithKategorie(katName) {
    openGridAll();
    // Find matching Duftfamilie or use category name to filter
    const kat = alleKategorien.find(k => k.name === katName);
    if (!kat) return;
    // Get all article IDs for this category
    const katIds = new Set(kat.artikel.map(a => a.id));
    // Apply custom filter by rendering only articles from this category
    const container = document.getElementById('grid-overlay-items');
    container.innerHTML = '';
    document.getElementById('grid-overlay-title').textContent = katName;
    kat.artikel.forEach(a => {
        container.appendChild(erstelleKarte(a, kat.slug));
    });
    document.getElementById('filter-count').textContent = `${kat.artikel.length} Parfüms`;
}

function openGridAll() {
    gridAllMode = true;
    gridFilter = { geschlecht: 'alle', duftfamilie: 'alle', sort: 'name' };
    document.getElementById('grid-overlay-title').textContent = 'Alle Parfüms';

    // Reset filter pills
    document.querySelectorAll('#grid-filter-bar .filter-pill').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('#grid-filter-bar .filter-pill[data-value="alle"]').forEach(p => p.classList.add('active'));
    document.querySelector('#filter-sort .filter-pill[data-value="name"]').classList.add('active');

    // Build Duftfamilie pills dynamically (primary family = first word)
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
    overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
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

    if (gridFilter.geschlecht !== 'alle') {
        items = items.filter(a => a.geschlecht === gridFilter.geschlecht);
    }
    if (gridFilter.duftfamilie !== 'alle') {
        items = items.filter(a => (a.duftfamilie || '').startsWith(gridFilter.duftfamilie));
    }

    // Deduplicate by article id (same perfume may appear in multiple categories)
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
}

function closeGrid() {
    const overlay = document.getElementById('grid-overlay');
    overlay.classList.add('hidden');
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    document.getElementById('grid-overlay-items').innerHTML = '';
    gridAllMode = false;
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
                <div class="accordion-item-meta">${escapeHtml(item.marke || item.katName)}</div>
                <div class="accordion-item-name">${escapeHtml(item.name)}</div>
                <svg class="accordion-chevron" width="12" height="7" viewBox="0 0 12 7" fill="none">
                    <path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <div class="accordion-item-body">
                <p class="accordion-item-text">${escapeHtml(item.beschreibung || '')}</p>
                <div class="accordion-konz">
                    ${(item.konzentrationen || []).map(k => `<span class="konz-pill">${escapeHtml(konzKurz(k))}</span>`).join('')}
                </div>
                <span class="accordion-link" onclick="openGrid('${item.katSlug}')">Alle ${escapeHtml(item.katName)} anzeigen ›</span>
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

    right.innerHTML = `
        <img class="acc-visual-img" src="" alt="" loading="lazy">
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
    container.style.background = '#F5F5F7';

    const nameEl  = container.querySelector('.acc-visual-name');
    const preisEl = container.querySelector('.acc-visual-preis');
    if (nameEl)  nameEl.textContent  = aktivItem.name;
    if (preisEl) preisEl.textContent = `ab € ${aktivItem.preis.toFixed(2)}`;

    requestAnimationFrame(() => { container.style.opacity = '1'; });
}

// ── WIDE HIGHLIGHT ────────────────────────────────────────────
function erstelleWideHighlight(kat) {
    if (!kat) return document.createElement('div');
    const section    = document.createElement('div');
    section.className = 'wide-highlight-section';
    const heights    = ['65%', '85%', '100%', '80%', '60%'];
    const shapesHTML = kat.artikel.slice(0, 5).map((item, i) =>
        `<div class="wide-hl-shape" style="height:${heights[i]};background:#E0E0E0;"></div>`
    ).join('');
    section.innerHTML = `
        <div class="wide-highlight-card"
             style="background:${kat.highlight_farbe || '#E8F0F5'};"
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

// ── VIDEO SECTION ─────────────────────────────────────────────
function erstelleVideoSection(opts) {
    const section     = document.createElement('div');
    section.className = 'video-section';
    section.innerHTML = `
        <div class="video-card" style="background:${safeColor(opts.bg || '#1A1A1A')};">
            <div class="video-embed" data-video-toggle>
                <video
                    src="${escapeHtml(opts.videoSrc || '/videos/perfume-hero.mp4')}"
                    muted autoplay loop playsinline
                    preload="metadata"
                ></video>
                <div class="video-sound-hint">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                        <line x1="23" y1="9" x2="17" y2="15"/>
                        <line x1="17" y1="9" x2="23" y2="15"/>
                    </svg>
                    <span>Für Ton klicken</span>
                </div>
            </div>
            <div class="video-content">
                <div class="video-eyebrow">${escapeHtml(opts.eyebrow || '')}</div>
                <h2 class="video-title">${escapeHtml(opts.title || '')}</h2>
                <p class="video-text">${escapeHtml(opts.text || '')}</p>
            </div>
        </div>
    `;
    return section;
}

// ── SPOTLIGHT CARD ────────────────────────────────────────────
function erstelleSpotlightCard(artikel, opts) {
    if (!artikel) return document.createElement('div');
    const section     = document.createElement('div');
    section.className = 'spotlight-section';
    const konzPills   = (artikel.konzentrationen || [])
        .map(k => `<span class="konz-pill">${escapeHtml(konzKurz(k))}</span>`).join('');
    section.innerHTML = `
        <div class="spotlight-card" style="background:${safeColor(opts.bg || '#F8F0F0')};">
            <div class="spotlight-visual">
                <span class="spotlight-marke">${escapeHtml(artikel.marke || '')}</span>
            </div>
            <div class="spotlight-content">
                ${opts.badge ? `<span class="spotlight-badge">${escapeHtml(opts.badge)}</span>` : ''}
                <h2 class="spotlight-name">${escapeHtml(artikel.name)}</h2>
                <p class="spotlight-desc">${escapeHtml(artikel.beschreibung || '')}</p>
                <div class="spotlight-konz">${konzPills}</div>
                <div class="spotlight-preis">ab € ${artikel.preis.toFixed(2)}</div>
                <span class="spotlight-link" onclick="openGrid('${opts.slug || artikel.katSlug || ''}')">Entdecken ›</span>
            </div>
        </div>
    `;
    return section;
}

// ── DUO SPOTLIGHT ─────────────────────────────────────────────
function erstelleDuoSpotlight(a1, a2, opts) {
    const section     = document.createElement('div');
    section.className = 'duo-spotlight-section';
    function duoItem(a) {
        return `
            <div class="duo-item">
                <div class="duo-visual">
                    <span class="duo-marke">${escapeHtml(a.marke || '')}</span>
                </div>
                <div class="duo-name">${escapeHtml(a.name)}</div>
                <div class="duo-preis">ab € ${a.preis.toFixed(2)}</div>
            </div>`;
    }
    section.innerHTML = `
        <div class="duo-card">
            <div class="duo-header">
                <h2 class="duo-title">${escapeHtml(opts.title || '')}</h2>
                <p class="duo-text">${escapeHtml(opts.text || '')}</p>
            </div>
            <div class="duo-grid">
                ${duoItem(a1)}
                <div class="duo-vs">vs</div>
                ${duoItem(a2)}
            </div>
        </div>
    `;
    return section;
}

// ── FEATURE CARDS CAROUSEL (Apple-Style) ──────────────────────
function fcProductCard(artikel, eyebrow, bg) {
    const noteRows = [];
    if (artikel.kopfnoten) noteRows.push({ label: 'Kopfnote', value: artikel.kopfnoten });
    if (artikel.herznoten) noteRows.push({ label: 'Herznote', value: artikel.herznoten });
    if (artikel.basisnoten) noteRows.push({ label: 'Basisnote', value: artikel.basisnoten });
    const notesHTML = noteRows.map(n =>
        `<div class="fc-prod-note"><span class="fc-prod-note-label">${escapeHtml(n.label)}</span><span class="fc-prod-note-value">${escapeHtml(n.value)}</span></div>`
    ).join('');
    const konzHTML = (artikel.konzentrationen || []).map(k =>
        `<span class="fc-prod-konz-pill">${escapeHtml(konzKurz(k))}</span>`
    ).join('');
    return {
        eyebrow,
        title: artikel.name,
        bg: bg || '#1D1D1F',
        isProduct: true,
        productHTML: `
            <div class="fc-prod-body">
                <div class="fc-prod-marke">${escapeHtml(artikel.marke || '')}</div>
                <p class="fc-prod-desc">${escapeHtml(artikel.beschreibung || '')}</p>
                <div class="fc-prod-notes">${notesHTML}</div>
                <div class="fc-prod-footer">
                    <div class="fc-prod-konz">${konzHTML}</div>
                    <div class="fc-prod-preis">ab € ${artikel.preis.toFixed(2)}</div>
                </div>
            </div>
        `,
        expandHTML: `
            <div class="fc-expand-eyebrow">${escapeHtml(eyebrow)}</div>
            <h2 class="fc-expand-title">${escapeHtml(artikel.name)}</h2>
            <p class="fc-expand-desc">${escapeHtml(artikel.beschreibung || '')}</p>
            <div class="fc-expand-meta">
                <span class="fc-expand-marke">${escapeHtml(artikel.marke || '')}</span>
                <span class="fc-expand-preis">ab € ${artikel.preis.toFixed(2)}</span>
            </div>
            <div class="fc-expand-konz">${(artikel.konzentrationen || []).map(k => `<span class="konz-pill">${escapeHtml(konzKurz(k))}</span>`).join('')}</div>
        `
    };
}

function erstelleFeatureCarousel() {
    const section = document.createElement('section');
    section.className = 'feature-carousel-section';

    const cards = [];

    // Card 1: Duft des Monats – Baccarat Rouge 540
    const dmArtikel = alleKategorien[0]?.artikel[3];
    if (dmArtikel) cards.push(fcProductCard(dmArtikel, 'Duft des Monats', '#3D0C0C'));

    // Card 2: Gegensätze – Blumig vs Aquatisch (text-only lab style)
    const a1 = alleKategorien[5]?.artikel[0];
    const a2 = alleKategorien[6]?.artikel[0];
    if (a1 && a2) {
        cards.push({
            eyebrow: 'Kontraste',
            title: 'Gegensätze\nziehen sich an.',
            bg: '#1D1D1F',
            isTextOnly: true,
            textContent: `
                <div class="fc-lab-grid">
                    <div class="fc-lab-item">
                        <div class="fc-lab-label">Blumig & Feminin</div>
                        <div class="fc-lab-name">${escapeHtml(a1.marke)} – ${escapeHtml(a1.name)}</div>
                        <div class="fc-lab-notes">${escapeHtml(a1.kopfnoten || '')} · ${escapeHtml(a1.herznoten || '')} · ${escapeHtml(a1.basisnoten || '')}</div>
                        <div class="fc-lab-preis">ab € ${a1.preis.toFixed(2)}</div>
                    </div>
                    <div class="fc-lab-vs">vs</div>
                    <div class="fc-lab-item">
                        <div class="fc-lab-label">Aquatisch & Frisch</div>
                        <div class="fc-lab-name">${escapeHtml(a2.marke)} – ${escapeHtml(a2.name)}</div>
                        <div class="fc-lab-notes">${escapeHtml(a2.kopfnoten || '')} · ${escapeHtml(a2.herznoten || '')} · ${escapeHtml(a2.basisnoten || '')}</div>
                        <div class="fc-lab-preis">ab € ${a2.preis.toFixed(2)}</div>
                    </div>
                </div>
            `,
            expandHTML: `
                <div class="fc-expand-eyebrow">Gegensätze ziehen sich an</div>
                <h2 class="fc-expand-title">Blumige Eleganz trifft aquatische Frische.</h2>
                <p class="fc-expand-desc">Zwei Welten treffen aufeinander: die zarten Blütenakkorde der femininen Parfümerie und die kühlen, ozeanischen Kompositionen – ein faszinierendes Spannungsfeld.</p>
                <div class="fc-expand-duo">
                    <div class="fc-expand-duo-item">
                        <div class="fc-expand-duo-name">${escapeHtml(a1.marke)} – ${escapeHtml(a1.name)}</div>
                        <div class="fc-expand-duo-preis">ab € ${a1.preis.toFixed(2)}</div>
                    </div>
                    <div class="fc-expand-duo-vs">vs</div>
                    <div class="fc-expand-duo-item">
                        <div class="fc-expand-duo-name">${escapeHtml(a2.marke)} – ${escapeHtml(a2.name)}</div>
                        <div class="fc-expand-duo-preis">ab € ${a2.preis.toFixed(2)}</div>
                    </div>
                </div>
            `
        });
    }

    // Card 3: Niche Video
    cards.push({
        eyebrow: 'Niche Fragrance',
        title: 'Beyond\nMainstream.',
        bg: '#0A0A12',
        isVideo: true,
        videoSrc: '/videos/perfume-niche.mp4',
        expandHTML: `
            <div class="fc-expand-eyebrow">Niche Fragrance</div>
            <h2 class="fc-expand-title">Beyond Mainstream.</h2>
            <p class="fc-expand-desc">Entdecke exklusive Kreationen jenseits des Mainstreams – für Individualisten und Liebhaber außergewöhnlicher Kompositionen.</p>
            <div class="fc-expand-video" data-video-toggle>
                <video
                    src="/videos/perfume-niche.mp4"
                    muted autoplay loop playsinline
                    preload="metadata"
                ></video>
                <div class="video-sound-hint">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                        <line x1="23" y1="9" x2="17" y2="15"/>
                        <line x1="17" y1="9" x2="23" y2="15"/>
                    </svg>
                    <span>Für Ton klicken</span>
                </div>
            </div>
        `
    });

    // Card 4: Black Opium – Bestseller
    const bo = alleKategorien[0]?.artikel[7];
    if (bo) cards.push(fcProductCard(bo, 'Bestseller', '#1A0A1E'));

    // Card 5: Tobacco Vanille – Süße Verführung
    if (alleKategorien[1]?.artikel[0]) cards.push(fcProductCard(alleKategorien[1].artikel[0], 'Süße Verführung', '#2C1810'));

    // Card 6: Light Blue – Summer Essential
    if (alleKategorien[2]?.artikel[0]) cards.push(fcProductCard(alleKategorien[2].artikel[0], 'Summer Essential', '#0C2340'));

    // Card 7: Oud Wood – Orient Klassiker
    if (alleKategorien[3]?.artikel[1]) cards.push(fcProductCard(alleKategorien[3].artikel[1], 'Orient Klassiker', '#1A1412'));

    // Card 8: Sauvage – Iconic
    const sv = alleKategorien[0]?.artikel[0];
    if (sv) cards.push(fcProductCard(sv, 'Iconic', '#0D1B2A'));

    // Card 9: Miss Dior – Blumig & Feminin
    if (alleKategorien[5]?.artikel[1]) cards.push(fcProductCard(alleKategorien[5].artikel[1], 'Blumig & Feminin', '#2A1428'));

    const cardsHTML = cards.map((c, i) => {
        let visualHTML = '';
        if (c.isTextOnly) {
            visualHTML = `<div class="fc-card-lab">${c.textContent}</div>`;
        } else if (c.isVideo) {
            visualHTML = `
                <div class="fc-card-video-embed">
                    <video
                        src="${escapeHtml(c.videoSrc || '')}"
                        muted autoplay loop playsinline
                        preload="metadata"
                    ></video>
                </div>`;
        } else if (c.isProduct) {
            visualHTML = c.productHTML;
        } else {
            visualHTML = '';
        }

        const titleLines = c.title.split('\n').join('<br>');

        return `
            <div class="fc-card" style="background:${safeColor(c.bg)}" data-fc-index="${i}">
                <div class="fc-card-text">
                    <div class="fc-card-eyebrow">${escapeHtml(c.eyebrow)}</div>
                    <h3 class="fc-card-title">${titleLines}</h3>
                </div>
                ${visualHTML}
                <button class="fc-card-plus" onclick="openFeatureCard(${i})" aria-label="Mehr anzeigen">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="9.5" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
                        <path d="M10 5v10M5 10h10" stroke="rgba(255,255,255,0.9)" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>`;
    }).join('');

    section.innerHTML = `
        <div class="fc-header">
            <h2 class="fc-section-title">Entdecke mehr.</h2>
        </div>
        <div class="fc-track-wrapper">
            <div class="fc-track">${cardsHTML}</div>
        </div>
        <div class="fc-arrows">
            <button class="arrow-btn" onclick="fcSlide(-1)" aria-label="Zurück">
                <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
                    <path d="M8 1L1 7.5L8 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
            <button class="arrow-btn" onclick="fcSlide(1)" aria-label="Weiter">
                <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
                    <path d="M1 1l7 6.5L1 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    `;

    window._fcExpandData = cards.map(c => c.expandHTML);

    return section;
}

// ── PASST PERFEKT ACCORDION (Apple-Style) ─────────────────────
function erstellePasstPerfekt() {
    const section = document.createElement('section');
    section.className = 'passt-section';

    const items = [
        {
            name: 'Holzig & Maskulin',
            text: 'Kraftvolle Kompositionen aus Zedernholz, Vetiver und Sandelholz – für den selbstbewussten Auftritt mit Tiefe und Charakter.',
            kat: alleKategorien[4],
            artikel: alleKategorien[4]?.artikel[0]
        },
        {
            name: 'Blumig & Feminin',
            text: 'Zarte Rosen, Jasmin und Iris verschmelzen zu eleganten Kreationen, die Weiblichkeit und Raffinesse unterstreichen.',
            kat: alleKategorien[5],
            artikel: alleKategorien[5]?.artikel[0]
        },
        {
            name: 'Orientalisch',
            text: 'Warme Gewürze, Amber und Oud entführen dich in die Welt des Orients – opulent, sinnlich und unvergesslich.',
            kat: alleKategorien[3],
            artikel: alleKategorien[3]?.artikel[0]
        },
        {
            name: 'Aquatisch & Frisch',
            text: 'Die Leichtigkeit von Meeresbrise und ozeanischen Noten – perfekt für den aktiven Lifestyle und heiße Sommertage.',
            kat: alleKategorien[6],
            artikel: alleKategorien[6]?.artikel[0]
        }
    ].filter(it => it.kat && it.artikel);

    if (items.length === 0) return document.createElement('div');

    const accItemsHTML = items.map((it, i) => `
        <div class="passt-item${i === 0 ? ' offen' : ''}" data-passt-idx="${i}">
            <div class="passt-item-header">
                <div class="passt-item-name">${escapeHtml(it.name)}</div>
                <svg class="passt-chevron" width="14" height="8" viewBox="0 0 14 8" fill="none">
                    <path d="M1 1l6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <div class="passt-item-body">
                <p class="passt-item-text">${escapeHtml(it.text)}</p>
                <span class="passt-item-link" onclick="openGridWithKategorie('${escapeHtml(it.kat.name)}')">Alle anzeigen ›</span>
            </div>
        </div>
    `).join('');

    const firstImg = items[0].artikel.bild_url || '';

    section.innerHTML = `
        <h2 class="passt-title">Passt perfekt.</h2>
        <div class="passt-card">
            <div class="passt-left">
                ${accItemsHTML}
            </div>
            <div class="passt-right">
                <img src="${escapeHtml(firstImg)}" alt="" loading="lazy">
            </div>
        </div>
    `;

    // Accordion logic
    setTimeout(() => {
        const allItems = section.querySelectorAll('.passt-item');
        const rightPanel = section.querySelector('.passt-right');
        const rightImg   = rightPanel?.querySelector('img');

        allItems.forEach((el) => {
            el.querySelector('.passt-item-header').addEventListener('click', () => {
                if (el.classList.contains('offen')) return;
                allItems.forEach(x => x.classList.remove('offen'));
                el.classList.add('offen');
                const idx = parseInt(el.dataset.passtIdx, 10);
                const item = items[idx];
                if (rightPanel && item?.artikel) {
                    if (rightImg) {
                        rightImg.style.opacity = '0';
                        setTimeout(() => {
                            rightImg.src = item.artikel.bild_url || '';
                            rightImg.style.opacity = '1';
                        }, 200);
                    }
                }
            });
        });
    }, 50);

    return section;
}

function fcSlide(dir) {
    const track = document.querySelector('.fc-track');
    if (!track) return;
    const card = track.querySelector('.fc-card');
    if (!card) return;
    const cardW = card.offsetWidth + 20; // gap
    track.scrollBy({ left: dir * cardW, behavior: 'smooth' });
}

function openFeatureCard(index) {
    const html = window._fcExpandData?.[index];
    if (!html) return;

    let overlay = document.getElementById('fc-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'fc-overlay';
        overlay.className = 'fc-overlay hidden';
        overlay.innerHTML = `
            <div class="fc-overlay-inner">
                <button class="fc-overlay-close" onclick="closeFeatureCard()">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                <div class="fc-overlay-content"></div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    overlay.querySelector('.fc-overlay-content').innerHTML = html;
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Attach click-to-unmute on expand video
    overlay.querySelectorAll('[data-video-toggle]').forEach(wrap => {
        const vid = wrap.querySelector('video');
        const hint = wrap.querySelector('.video-sound-hint');
        if (!vid) return;
        wrap.style.cursor = 'pointer';
        wrap.addEventListener('click', () => {
            vid.muted = !vid.muted;
            if (hint) hint.classList.toggle('is-muted', vid.muted);
        });
    });
}

function closeFeatureCard() {
    const overlay = document.getElementById('fc-overlay');
    if (overlay) {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// ── BANNER CTA ────────────────────────────────────────────────
function erstelleBannerSection() {
    const section     = document.createElement('div');
    section.className = 'banner-section';
    section.innerHTML = `
        <div class="banner-card">
            <div class="banner-content">
                <div class="banner-eyebrow">Newsletter</div>
                <h2 class="banner-title">Finde deinen<br>Signature Scent.</h2>
                <p class="banner-text">Personalisierte Duftempfehlungen, exklusive Angebote und Early Access zu neuen Kreationen.</p>
                <div class="banner-cta">
                    <input class="banner-input" type="email" placeholder="Deine E-Mail-Adresse">
                    <button class="banner-btn">Anmelden</button>
                </div>
            </div>
        </div>
    `;
    return section;
}