// ── USER LADEN ────────────────────────────────────────────────
async function ladeCurrentUser() {
    try {
        const { user } = await apiFetch('/api/auth/me');
        currentUser = user;
    } catch (e) { currentUser = null; }
    aktualisiereUserUI();
    if (currentUser) await ladeWishlist();
}

function aktualisiereUserUI() {
    const badge = document.getElementById('user-name-badge');
    const btn   = document.getElementById('user-btn');
    if (currentUser) {
        badge.textContent = currentUser.name.split(' ')[0];
        badge.classList.remove('hidden');
        btn.classList.add('user-btn-active');
    } else {
        badge.classList.add('hidden');
        btn.classList.remove('user-btn-active');
    }
}

// ── AUTH DRAWER ───────────────────────────────────────────────
function toggleAuthDrawer() {
    const drawer   = document.getElementById('auth-drawer');
    const backdrop = document.getElementById('auth-backdrop');
    const isOpen   = drawer.classList.contains('auth-open');

    if (isOpen) {
        drawer.classList.replace('auth-open', 'auth-closed');
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    } else {
        drawer.classList.replace('auth-closed', 'auth-open');
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        currentUser ? zeigeUserView() : zeigeLogin();
    }
}

function zeigeLogin() {
    document.getElementById('auth-view-login').classList.remove('hidden');
    document.getElementById('auth-view-register').classList.add('hidden');
    document.getElementById('auth-view-user').classList.add('hidden');
}

function zeigeRegister() {
    document.getElementById('auth-view-login').classList.add('hidden');
    document.getElementById('auth-view-register').classList.remove('hidden');
    document.getElementById('auth-view-user').classList.add('hidden');
}

async function zeigeUserView() {
    document.getElementById('auth-view-login').classList.add('hidden');
    document.getElementById('auth-view-register').classList.add('hidden');
    document.getElementById('auth-view-user').classList.remove('hidden');
    document.getElementById('user-greeting').textContent = `Hallo, ${currentUser.name.split(' ')[0]}!`;
    if (currentUser.rolle === 'admin')
        document.getElementById('tab-admin-btn').style.display = 'block';
    await ladeWishlistView();
    await ladeOrdersView();
}

// ── LOGIN / REGISTER / LOGOUT ─────────────────────────────────
async function login() {
    const email    = document.getElementById('login-email').value.trim();
    const passwort = document.getElementById('login-passwort').value;
    const fehler   = document.getElementById('login-fehler');

    let res;
    try {
        res = await apiFetch('/api/auth/login', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, passwort })
        });
    } catch (e) {
        fehler.textContent = 'Verbindungsfehler. Bitte erneut versuchen.';
        fehler.classList.remove('hidden');
        return;
    }

    if (!res.erfolg) {
        fehler.textContent = res.meldung;
        fehler.classList.remove('hidden');
        return;
    }
    fehler.classList.add('hidden');
    currentUser = res.user;
    aktualisiereUserUI();
    await fetchCsrfToken(); // Neues Token nach Session-Regeneration
    await ladeWishlist();
    zeigeUserView();
}

async function register() {
    const name     = document.getElementById('reg-name').value.trim();
    const email    = document.getElementById('reg-email').value.trim();
    const passwort = document.getElementById('reg-passwort').value;
    const fehler   = document.getElementById('reg-fehler');

    let res;
    try {
        res = await apiFetch('/api/auth/register', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, passwort })
        });
    } catch (e) {
        fehler.textContent = 'Verbindungsfehler. Bitte erneut versuchen.';
        fehler.classList.remove('hidden');
        return;
    }

    if (!res.erfolg) {
        fehler.textContent = res.meldung;
        fehler.classList.remove('hidden');
        return;
    }
    fehler.classList.add('hidden');
    currentUser = res.user;
    aktualisiereUserUI();
    await fetchCsrfToken(); // Neues Token nach Session-Regeneration
    zeigeUserView();
}

async function logout() {
    await apiFetch('/api/auth/logout', { method: 'POST' });
    currentUser = null;
    wishlistIds.clear();
    aktualisiereUserUI();
    aktualisiereHerzen();
    toggleAuthDrawer();
    // Neues CSRF-Token nach Session-Wechsel
    await fetchCsrfToken();
}

// ── TABS ─────────────────────────────────────────────────────
function wechsleTab(btn, tabId) {
    document.querySelectorAll('.user-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.user-tab-content').forEach(c => c.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById(tabId).classList.remove('hidden');
}

// ── WISHLIST ─────────────────────────────────────────────────
function herzSVG(aktiv) {
    const fill   = aktiv ? '#FF3B30' : 'none';
    const stroke = aktiv ? '#FF3B30' : 'currentColor';
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>`;
}

async function ladeWishlist() {
    if (!currentUser) return;
    try {
        const items = await apiFetch('/api/user/wishlist');
        wishlistIds = new Set(items.map(i => i.id));
        aktualisiereHerzen();
    } catch (e) { console.error('Wishlist laden fehlgeschlagen:', e); }
}

async function wishlistToggle(event, artikelId) {
    event.stopPropagation();
    if (!currentUser) { toggleAuthDrawer(); return; }

    await apiFetch('/api/user/wishlist', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artikel_id: artikelId })
    });
    await ladeWishlist();

    const userView = document.getElementById('auth-view-user');
    if (userView && !userView.classList.contains('hidden'))
        await ladeWishlistView();
}

function aktualisiereHerzen() {
    document.querySelectorAll('.herz-btn').forEach(btn => {
        const id    = parseInt(btn.dataset.id);
        const aktiv = wishlistIds.has(id);
        btn.classList.toggle('herz-aktiv', aktiv);
        btn.innerHTML = herzSVG(aktiv);
    });
}

async function ladeWishlistView() {
    const container = document.getElementById('wishlist-items');
    let items;
    try {
        items = await apiFetch('/api/user/wishlist');
    } catch { container.innerHTML = '<p class="user-leer">Laden fehlgeschlagen.</p>'; return; }

    if (!items.length) {
        container.innerHTML = '<p class="user-leer">Noch nichts auf der Wunschliste.</p>';
        return;
    }
    container.innerHTML = '';
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'user-list-item';
        div.innerHTML = `
            <div class="user-list-thumb">${item.bild_url ? `<img src="${escapeHtml(item.bild_url)}" alt="">` : `<span>${escapeHtml(item.name)}</span>`}</div>
            <div class="user-list-info" onclick="springeZuArtikel(${item.id})" style="cursor:pointer">
                <div class="user-list-name">${escapeHtml(item.marke || '')} – ${escapeHtml(item.name)}</div>
                <div class="user-list-preis">ab € ${item.preis.toFixed(2)}</div>
                <div class="user-list-link">Zum Artikel ›</div>
            </div>
            <button class="user-list-remove" onclick="wishlistToggle(event,${item.id})">✕</button>
        `;
        container.appendChild(div);
    });
}

function springeZuArtikel(artikelId) {
    const drawer   = document.getElementById('auth-drawer');
    const backdrop = document.getElementById('auth-backdrop');
    drawer.classList.replace('auth-open', 'auth-closed');
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';

    const bild = document.getElementById(`bild-wrap-${artikelId}`);
    if (bild) {
        setTimeout(() => {
            const karte = bild.closest('.produkt-karte');
            karte?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (karte) {
                karte.style.transition = 'box-shadow 0.3s ease';
                karte.style.boxShadow  = '0 0 0 3px var(--blue)';
                setTimeout(() => karte.style.boxShadow = '', 1500);
            }
        }, 350);
    } else {
        for (const kat of alleKategorien) {
            if (kat.artikel.find(a => a.id === artikelId)) {
                const sektion = document.getElementById(`kat-${kat.slug}`);
                if (sektion) setTimeout(() => sektion.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
                break;
            }
        }
    }
}

// ── BESTELLHISTORIE ───────────────────────────────────────────
async function ladeOrdersView() {
    const container    = document.getElementById('order-items');
    let bestellungen;
    try {
        bestellungen = await apiFetch('/api/user/bestellungen/meine');
    } catch { container.innerHTML = '<p class="user-leer">Laden fehlgeschlagen.</p>'; return; }

    if (!bestellungen.length) {
        container.innerHTML = '<p class="user-leer">Noch keine Bestellungen.</p>';
        return;
    }
    container.innerHTML = '';
    bestellungen.forEach(b => {
        const div = document.createElement('div');
        div.className = 'order-item';
        div.innerHTML = `
            <div class="order-header">
                <span class="order-nr">Bestellung #${b.id}</span>
                <span class="order-datum">${b.datum}</span>
                <span class="order-total">€ ${b.gesamt.toFixed(2)}</span>
            </div>
            <div class="order-artikel">
                ${b.artikel.map(a => `
                    <div class="order-artikel-zeile">
                        <span>${escapeHtml(a.artikel_name)}${a.konzentration ? ' · ' + escapeHtml(a.konzentration) : ''}${a.ml ? ' · ' + escapeHtml(a.ml) : ''} ×${a.menge}</span>
                        <span>€ ${(a.preis * a.menge).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(div);
    });
}