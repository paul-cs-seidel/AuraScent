// ── GLOBALER STATE ─────────────────────────────────────────────
let alleKategorien = [];
let aktiveFarben   = {};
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