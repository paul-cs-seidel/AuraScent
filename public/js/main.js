// ── GLOBALER STATE ─────────────────────────────────────────────
let alleKategorien = [];
let aktiveFarben   = {};
let currentUser    = null;
let wishlistIds    = new Set();

// ── INIT ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
    alleKategorien = await fetch('/api/kategorien').then(r => r.json());
    renderNav();
    renderAlles();
    ladeWarenkorb();
    await ladeCurrentUser();
});

// ── NAV ────────────────────────────────────────────────────────
function renderNav() {
    const nav = document.getElementById('nav-links');
    alleKategorien.forEach(k => {
        const a = document.createElement('a');
        a.className   = 'nav-link';
        a.textContent = k.name;
        a.href        = `#kat-${k.slug}`;
        nav.appendChild(a);
    });
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.style.opacity   = '1';
            e.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.08 });

// ── GLOBALER CLICK: Merge-Popups schließen ────────────────────
document.addEventListener('click', (e) => {
    if (!e.target.closest('.merge-pill-wrap') && !e.target.closest('.merge-popup')) {
        document.querySelectorAll('.merge-popup').forEach(p => p.classList.add('hidden'));
    }
});