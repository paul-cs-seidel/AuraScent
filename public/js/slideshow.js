// ── SLIDESHOW DATA ─────────────────────────────────────────────
const slideshowData = [
    {
        name: 'Burberry Hero',
        marke: 'Burberry',
        beschreibung: 'Burberrys Vision von modernem Heldentum fordert traditionelle Stereotypen heraus. Hero verbindet Stärke und Subtilität, Kraft und Empfindlichkeit zu einem fesselnden Duft voller Gegensätze.',
        kopf: 'Bergamotte-Essenz',
        herz: 'Zedernholz-Trio aus Virginia, Atlas & Himalaya',
        basis: 'Schwarzer Pfeffer, Wacholder',
        bild: '/assets/images/slideshow/burberry-hero.jpg',
        farbe: '#F3EDE8'
    },
    {
        name: "Terre d'Hermès",
        marke: 'Hermès',
        beschreibung: 'Eine Verbindung aus Erde und Himmel – mineralisch, holzig und einzigartig. Terre d\'Hermès ist eine Hommage an die Rohstoffe der Natur, an den Mann, der festen Boden unter den Füßen hat.',
        kopf: 'Grapefruit, Orange',
        herz: 'Pfeffer, Geranium, Patchouli',
        basis: 'Vetiver, Benzoe, Zedernholz',
        bild: '/assets/images/slideshow/terre-dhermes.webp',
        farbe: '#F5EDE0'
    },
    {
        name: 'Paradoxe Le Parfum',
        marke: 'Prada',
        beschreibung: 'Pradas radikale Neuinterpretation des Gourmand-Dufts. Eine süchtig machende Intensität aus unerwarteten Noten – sinnliche Blüten treffen auf gesalzene Pistazie und cremiges Sandelholz.',
        kopf: 'Neroliöl, Orangenblüten-Absolut',
        herz: 'Gesalzener Pistazienakkord',
        basis: 'Cremiger Sandelholzakkord',
        bild: '/assets/images/slideshow/prada-paradoxe.jpg',
        farbe: '#EDF8F0'
    },
    {
        name: 'Oud Wood',
        marke: 'Tom Ford',
        beschreibung: 'Tom Ford verwendet seltene Oud-Noten, um die Sinne mit dunkler, erdiger Sinnlichkeit zu überwältigen. Exotisches Rosenholz und Kardamom bereiten den Weg für eine rauchige, kostbare Komposition.',
        kopf: 'Oud, Brasilianisches Rosenholz',
        herz: 'Kardamom, Sandelholz, Szechuan-Pfeffer',
        basis: 'Tonkabohne, Vetiver, Amber',
        bild: '/assets/images/slideshow/oud-wood.webp',
        farbe: '#EDE8E0'
    }
];

// ── SLIDESHOW STATE ────────────────────────────────────────────
let slideshowIndex     = 0;
let slideshowTimer     = null;
let slideshowPlaying   = true;
let slideshowWasPlaying = false;

// ── SLIDE BUY HTML ─────────────────────────────────────────────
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
                                onclick="slideMergeKaufen(${id})">${ICON_CART}</button>
                    </div>
                    <button class="merge-close-btn" onclick="slideCollapse(${id})">✕</button>
                </div>
            </div>
        </div>
    `;
}

// ── SLIDE MERGE WRAPPERS (delegate to unified merge) ───────────
function slideExpand(itemId) {
    slideshowWasPlaying = slideshowPlaying;
    if (slideshowPlaying) pauseSlideshow();
    _mergeExpand('slide', itemId);
}

function slideCollapse(itemId) {
    _mergeCollapse('slide', itemId);
    if (slideshowWasPlaying) resumeSlideshow();
}

function slideTogglePopup(typ, itemId)           { _mergeTogglePopup('slide', typ, itemId); }
function slideWaehleKonzentration(itemId, konz)  { _mergeWaehleKonz('slide', itemId, konz); }
function slideWaehleMl(itemId, ml)               { _mergeWaehleMl('slide', itemId, ml); }
function slideAenderMenge(itemId, delta)          { _mergeAenderMenge('slide', itemId, delta); }
async function slideMergeKaufen(itemId)          { await _mergeKaufen('slide', itemId); }

// ── INIT & NAVIGATION ─────────────────────────────────────────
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

function pauseSlideshow() {
    slideshowPlaying = false;
    clearInterval(slideshowTimer);
    updatePlayIcon();
}

function resumeSlideshow() {
    slideshowPlaying = true;
    startSlideshowTimer();
    updatePlayIcon();
}
