// ── ALLES RENDERN ─────────────────────────────────────────────
function renderAlles() {
    const container = document.getElementById('kategorien-container');
    initSlideshow();

    if (alleKategorien[0]) {
        const bsCopy = { ...alleKategorien[0], artikel: alleKategorien[0].artikel.slice(0, 7) };
        container.appendChild(erstelleKatSektion(bsCopy));
    }

    container.appendChild(erstelleVideoSection({
        eyebrow: 'Die Kunst der Parfümerie',
        title: 'Discover the Process',
        text: 'Von der Ernte der Rohstoffe bis zum fertigen Flakon – erlebe die Magie hinter jedem Tropfen.',
        bg: '#1A1A1A',
        videoSrc: '/videos/perfume-hero.mp4'
    }));

    container.appendChild(erstelleFeatureCarousel());
    container.appendChild(erstellePasstPerfekt());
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

    kat.artikel.forEach(item => track.appendChild(erstelleKarte(item, kat.slug)));

    const more = document.createElement('div');
    more.className = 'more-karte';
    more.onclick   = () => openGrid(kat.slug);
    more.innerHTML = `
        <div class="more-karte-bild">
            <div class="more-dots">
                <div class="more-dot"></div><div class="more-dot"></div><div class="more-dot"></div>
            </div>
        </div>
        <span class="more-karte-label">Alle ${escapeHtml(kat.name)}<br>anzeigen</span>
    `;
    track.appendChild(more);

    const arrowsRow = document.createElement('div');
    arrowsRow.className = 'slider-arrows-row';
    arrowsRow.innerHTML = `
        <button class="arrow-btn" onclick="slide('${kat.slug}', -1)" aria-label="Zurück">${ICON_ARROW_LEFT}</button>
        <button class="arrow-btn" onclick="slide('${kat.slug}', 1)" aria-label="Weiter">${ICON_ARROW_RIGHT}</button>
    `;

    outer.appendChild(track);
    sektion.appendChild(header);
    sektion.appendChild(outer);
    sektion.appendChild(arrowsRow);
    return sektion;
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

// ── FEATURE CARDS CAROUSEL ────────────────────────────────────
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

    const dmArtikel = alleKategorien[0]?.artikel[3];
    if (dmArtikel) cards.push(fcProductCard(dmArtikel, 'Duft des Monats', '#3D0C0C'));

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

    const bo = alleKategorien[0]?.artikel[7];
    if (bo) cards.push(fcProductCard(bo, 'Bestseller', '#1A0A1E'));

    if (alleKategorien[1]?.artikel[0]) cards.push(fcProductCard(alleKategorien[1].artikel[0], 'Süße Verführung', '#2C1810'));
    if (alleKategorien[2]?.artikel[0]) cards.push(fcProductCard(alleKategorien[2].artikel[0], 'Summer Essential', '#0C2340'));
    if (alleKategorien[3]?.artikel[1]) cards.push(fcProductCard(alleKategorien[3].artikel[1], 'Orient Klassiker', '#1A1412'));

    const sv = alleKategorien[0]?.artikel[0];
    if (sv) cards.push(fcProductCard(sv, 'Iconic', '#0D1B2A'));

    if (alleKategorien[5]?.artikel[1]) cards.push(fcProductCard(alleKategorien[5].artikel[1], 'Blumig & Feminin', '#2A1428'));

    const cardsHTML = cards.map((c, i) => {
        let visualHTML = '';
        if (c.isTextOnly) {
            visualHTML = `<div class="fc-card-lab">${c.textContent}</div>`;
        } else if (c.isVideo) {
            visualHTML = `
                <div class="fc-card-video-embed">
                    <video src="${escapeHtml(c.videoSrc || '')}" muted autoplay loop playsinline preload="metadata"></video>
                </div>`;
        } else if (c.isProduct) {
            visualHTML = c.productHTML;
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
            <button class="arrow-btn" onclick="fcSlide(-1)" aria-label="Zurück">${ICON_ARROW_LEFT}</button>
            <button class="arrow-btn" onclick="fcSlide(1)" aria-label="Weiter">${ICON_ARROW_RIGHT}</button>
        </div>
    `;

    window._fcExpandData = cards.map(c => c.expandHTML);
    return section;
}

function fcSlide(dir) {
    const track = document.querySelector('.fc-track');
    if (!track) return;
    const card = track.querySelector('.fc-card');
    if (!card) return;
    const cardW = card.offsetWidth + 20;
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

// ── PASST PERFEKT ACCORDION ───────────────────────────────────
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
