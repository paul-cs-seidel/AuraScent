// ── GLOBALER STATE ─────────────────────────────────────────────
let alleKategorien = [];
let currentUser    = null;
let wishlistIds    = new Set();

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
});