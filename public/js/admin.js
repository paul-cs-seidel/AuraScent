// @ts-check
/// <reference path="frontend.d.ts" />

// ── ADMIN PANEL ───────────────────────────────────────────────
/** @type {AdminArtikelDetail | null} */
let adminArtikelDetail = null;

async function oeffneAdmin() {
    document.getElementById('admin-panel').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    adminZeigeListenView();
    await Promise.all([
        ladeAdminArtikel(),
        ladeAdminKategorien(),
        ladeAdminUsers(),
        ladeAdminOrders()
    ]);
}

function schliesseAdmin() {
    document.getElementById('admin-panel').classList.add('hidden');
    document.body.style.overflow = '';
    adminArtikelDetail = null;
}

function wechsleAdminTab(btn, tabId) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById(tabId).classList.remove('hidden');
    if (tabId === 'admin-tab-artikel') adminZeigeListenView();
}

// ── VIEWS ─────────────────────────────────────────────────────
function adminZeigeListenView() {
    document.getElementById('admin-artikel-listen-view').classList.remove('hidden');
    document.getElementById('admin-artikel-detail-view').classList.add('hidden');
    adminArtikelDetail = null;
}

/** @param {number} id */
async function adminZeigeDetailView(id) {
    let data;
    try {
        data = await apiFetch(`/api/admin/artikel/${id}`);
    } catch { return alert('Fehler beim Laden.'); }
    if (data.fehler) return alert(data.fehler);
    adminArtikelDetail = data;

    document.getElementById('admin-artikel-listen-view').classList.add('hidden');
    document.getElementById('admin-artikel-detail-view').classList.remove('hidden');
    adminRenderDetail();
}

// ── ARTIKEL LISTE ─────────────────────────────────────────────
async function ladeAdminArtikel() {
    const container = document.getElementById('admin-artikel-liste');
    let artikel;
    try {
        artikel = await apiFetch('/api/admin/artikel');
    } catch { container.innerHTML = '<p>Laden fehlgeschlagen.</p>'; return; }
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr><th>ID</th><th>Name</th><th>Marke</th><th>Kategorie</th><th>Preis ab</th><th>Varianten</th><th>Aktion</th></tr>
            </thead>
            <tbody>
                ${artikel.map(a => `
                    <tr class="admin-row-clickable" onclick="adminZeigeDetailView(${a.id})">
                        <td>${a.id}</td>
                        <td><strong>${escapeHtml(a.name)}</strong></td>
                        <td>${escapeHtml(a.marke || '')}</td>
                        <td>${escapeHtml(a.kategorie_name)}</td>
                        <td>€ ${a.preis ? a.preis.toFixed(2) : '-'}</td>
                        <td>${a.varianten_count || 0}</td>
                        <td><button class="admin-del-btn" onclick="event.stopPropagation();artikelLoeschen(${a.id})">Löschen</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function ladeAdminKategorien() {
    let kats;
    try {
        kats = await apiFetch('/api/admin/kategorien');
    } catch { return; }
    const sel = document.getElementById('admin-kat');
    sel.innerHTML = '<option value="">Kategorie wählen</option>';
    kats.forEach(k => sel.innerHTML += `<option value="${k.id}">${escapeHtml(k.name)}</option>`);
}

async function artikelHinzufuegen() {
    const kat_id      = document.getElementById('admin-kat').value;
    const name        = document.getElementById('admin-name').value.trim();
    const marke       = document.getElementById('admin-marke').value.trim();
    const duftfamilie = document.getElementById('admin-duft').value.trim();
    const geschlecht  = document.getElementById('admin-geschlecht').value;

    if (!kat_id || !name) return alert('Kategorie und Name sind Pflichtfelder!');
    if (name.length > 200 || marke.length > 200) return alert('Name/Marke darf max. 200 Zeichen lang sein.');

    const res = await apiFetch('/api/admin/artikel', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kategorie_id: parseInt(kat_id, 10), name, marke, duftfamilie, geschlecht })
    }).catch(e => e.body || { fehler: e.message });

    if (res.fehler) return alert(res.fehler);

    ['admin-name', 'admin-marke', 'admin-duft'].forEach(id =>
        document.getElementById(id).value = ''
    );
    await ladeAdminArtikel();
    if (res.id) adminZeigeDetailView(res.id);
}

/** @param {number} id */
async function artikelLoeschen(id) {
    if (!confirm('Artikel wirklich löschen?')) return;
    await apiFetch(`/api/admin/artikel/${id}`, { method: 'DELETE' });
    adminZeigeListenView();
    await ladeAdminArtikel();
}

// ── DETAIL VIEW ───────────────────────────────────────────────
function adminRenderDetail() {
    const a = adminArtikelDetail;
    if (!a) return;
    const container = document.getElementById('admin-artikel-detail');
    container.innerHTML = `
        <div class="admin-detail-head">
            <div>
                <h3>${escapeHtml(a.name)}</h3>
                <span class="admin-detail-meta">${escapeHtml(a.marke || '')} · ${escapeHtml(a.kategorie_name)} · ${escapeHtml(a.geschlecht)}</span>
            </div>
            <button class="admin-del-btn" onclick="artikelLoeschen(${a.id})">Artikel löschen</button>
        </div>

        <div class="admin-section">
            <h4>Grunddaten bearbeiten</h4>
            <div class="admin-form-grid">
                <input id="ad-name" class="admin-input" placeholder="Name" value="${escapeHtml(a.name)}">
                <input id="ad-marke" class="admin-input" placeholder="Marke" value="${escapeHtml(a.marke || '')}">
                <input id="ad-duftfamilie" class="admin-input" placeholder="Duftfamilie" value="${escapeHtml(a.duftfamilie || '')}">
                <select id="ad-geschlecht" class="admin-input">
                    ${['Herren', 'Damen', 'Unisex'].map(g => `<option ${g === a.geschlecht ? 'selected' : ''}>${g}</option>`).join('')}
                </select>
            </div>
            <button class="btn-primary admin-btn-sm" onclick="adminSaveGrunddaten()">Speichern</button>
        </div>

        <div class="admin-section">
            <div class="admin-section-head">
                <h4>Konzentrationen</h4>
                <button class="btn-primary admin-btn-sm" onclick="adminNeueKonzentration()">+ Konzentration</button>
            </div>
            <div id="admin-konz-list">
                ${a.konzentrationen.map(k => adminRenderKonzCard(k)).join('')}
            </div>
        </div>
    `;
}

/** @param {AdminKonzentration} k @returns {string} */
function adminRenderKonzCard(k) {
    const variantenHTML = k.varianten.map(v => `
        <div class="admin-var-row" id="admin-var-${v.id}">
            <span class="admin-var-ml">${escapeHtml(v.ml)}</span>
            <input type="number" step="0.01" class="admin-input admin-input-sm" value="${v.preis}" onchange="adminSaveVariante(${v.id}, 'preis', parseFloat(this.value))">
            <input type="number" class="admin-input admin-input-sm" value="${v.bestand}" onchange="adminSaveVariante(${v.id}, 'bestand', parseInt(this.value, 10))">
            <button class="admin-x-btn" onclick="adminDeleteVariante(${v.id},${k.id})" title="Variante löschen">&times;</button>
        </div>
    `).join('');

    return `
        <div class="admin-konz-card" id="admin-konz-${k.id}">
            <div class="admin-konz-head">
                <h5>${escapeHtml(k.konzentration)}</h5>
                <button class="admin-x-btn admin-x-red" onclick="adminDeleteKonz(${k.id})" title="Konzentration löschen">&times;</button>
            </div>

            <div class="admin-konz-bild-row">
                ${k.bild_url
                    ? `<img src="${escapeHtml(k.bild_url)}" class="admin-konz-thumb" alt="">`
                    : `<div class="admin-konz-thumb admin-konz-thumb-empty">Kein Bild</div>`}
                <input type="text" class="admin-input admin-input-grow" id="admin-konz-bild-${k.id}" placeholder="Bild-URL" value="${escapeHtml(k.bild_url || '')}">
            </div>

            <textarea class="admin-input admin-textarea" id="admin-konz-desc-${k.id}" placeholder="Beschreibung">${escapeHtml(k.beschreibung || '')}</textarea>

            <div class="admin-form-grid admin-form-grid-3">
                <input class="admin-input" id="admin-konz-kopf-${k.id}" placeholder="Kopfnoten" value="${escapeHtml(k.kopfnoten || '')}">
                <input class="admin-input" id="admin-konz-herz-${k.id}" placeholder="Herznoten" value="${escapeHtml(k.herznoten || '')}">
                <input class="admin-input" id="admin-konz-basis-${k.id}" placeholder="Basisnoten" value="${escapeHtml(k.basisnoten || '')}">
            </div>

            <button class="btn-primary admin-btn-sm" onclick="adminSaveKonz(${k.id})">Konzentration speichern</button>

            <div class="admin-var-section">
                <div class="admin-var-header">
                    <span>ml</span><span>Preis (€)</span><span>Bestand</span><span></span>
                </div>
                ${variantenHTML}
                <div class="admin-var-add">
                    <select class="admin-input admin-input-sm" id="admin-new-ml-${k.id}">
                        ${ML_SIZES.map(ml => `<option value="${ml}">${ml}</option>`).join('')}
                    </select>
                    <input type="number" step="0.01" class="admin-input admin-input-sm" id="admin-new-preis-${k.id}" placeholder="Preis">
                    <button class="btn-primary admin-btn-sm" onclick="adminAddVariante(${k.id})">+</button>
                </div>
            </div>
        </div>
    `;
}

// ── SAVE HANDLERS ─────────────────────────────────────────────
async function adminSaveGrunddaten() {
    const id = adminArtikelDetail?.id;
    if (!id) return;
    const res = await apiFetch(`/api/admin/artikel/${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: document.getElementById('ad-name').value.trim(),
            marke: document.getElementById('ad-marke').value.trim(),
            duftfamilie: document.getElementById('ad-duftfamilie').value.trim(),
            geschlecht: document.getElementById('ad-geschlecht').value
        })
    }).catch(e => e.body || { fehler: e.message });
    if (res.erfolg) {
        await adminZeigeDetailView(id);
        await ladeAdminArtikel();
    }
}

async function adminSaveKonz(kid) {
    const res = await apiFetch(`/api/admin/konzentrationen/${kid}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            beschreibung: document.getElementById(`admin-konz-desc-${kid}`).value,
            kopfnoten: document.getElementById(`admin-konz-kopf-${kid}`).value,
            herznoten: document.getElementById(`admin-konz-herz-${kid}`).value,
            basisnoten: document.getElementById(`admin-konz-basis-${kid}`).value,
            bild_url: document.getElementById(`admin-konz-bild-${kid}`).value
        })
    }).catch(e => e.body || { fehler: e.message });
    if (res.erfolg) await adminZeigeDetailView(adminArtikelDetail.id);
}

async function adminDeleteKonz(kid) {
    if (!confirm('Konzentration und alle zugehörigen Varianten löschen?')) return;
    await apiFetch(`/api/admin/konzentrationen/${kid}`, { method: 'DELETE' });
    await adminZeigeDetailView(adminArtikelDetail.id);
}

async function adminNeueKonzentration() {
    const konz = prompt('Konzentration wählen:\n1 = Eau de Cologne\n2 = Eau de Toilette\n3 = Eau de Parfum\n4 = Parfum\n5 = Elixir\n6 = Extrait de Parfum');
    const map = { '1': 'Eau de Cologne', '2': 'Eau de Toilette', '3': 'Eau de Parfum', '4': 'Parfum', '5': 'Elixir', '6': 'Extrait de Parfum' };
    const name = map[konz] || konz;
    if (!name) return;

    const res = await apiFetch('/api/admin/konzentrationen', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artikel_id: adminArtikelDetail.id, konzentration: name })
    }).catch(e => e.body || { fehler: e.message });
    if (res.fehler) return alert(res.fehler);
    await adminZeigeDetailView(adminArtikelDetail.id);
}

async function adminSaveVariante(vid, feld, wert) {
    if (isNaN(wert)) return;
    try {
        await apiFetch(`/api/admin/varianten/${vid}`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ [feld]: wert })
        });
    } catch (e) {
        console.error('Variante speichern fehlgeschlagen:', e);
    }
}

async function adminDeleteVariante(vid, kid) {
    try {
        await apiFetch(`/api/admin/varianten/${vid}`, { method: 'DELETE' });
    } catch (e) {
        console.error('Variante löschen fehlgeschlagen:', e);
    }
    await adminZeigeDetailView(adminArtikelDetail.id);
}

async function adminAddVariante(kid) {
    const ml = document.getElementById(`admin-new-ml-${kid}`).value;
    const preis = parseFloat(document.getElementById(`admin-new-preis-${kid}`).value);
    if (!ml || !preis || preis <= 0 || preis > 99999) return alert('Gültige ml und Preis ausfüllen!');

    const res = await apiFetch('/api/admin/varianten', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ konzentration_id: kid, ml, preis })
    }).catch(e => e.body || { fehler: e.message });
    if (res.fehler) return alert(res.fehler);
    await adminZeigeDetailView(adminArtikelDetail.id);
}


// ── NUTZER ────────────────────────────────────────────────────
async function ladeAdminUsers() {
    const container = document.getElementById('admin-users-liste');
    let users;
    try {
        users = await apiFetch('/api/admin/users');
    } catch { container.innerHTML = '<p>Laden fehlgeschlagen.</p>'; return; }
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr><th>ID</th><th>Name</th><th>E-Mail</th><th>Rolle</th><th>Erstellt</th></tr>
            </thead>
            <tbody>
                ${users.map(u => `
                    <tr>
                        <td>${u.id}</td>
                        <td>${escapeHtml(u.name)}</td>
                        <td>${escapeHtml(u.email)}</td>
                        <td><span class="rolle-badge rolle-${u.rolle}">${u.rolle}</span></td>
                        <td>${u.erstellt_am}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// ── BESTELLUNGEN ──────────────────────────────────────────────
async function ladeAdminOrders() {
    const container    = document.getElementById('admin-orders-liste');
    let bestellungen;
    try {
        bestellungen = await apiFetch('/api/admin/bestellungen');
    } catch { container.innerHTML = '<p>Laden fehlgeschlagen.</p>'; return; }
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr><th>ID</th><th>Kunde</th><th>Datum</th><th>Gesamt</th><th>Artikel</th></tr>
            </thead>
            <tbody>
                ${bestellungen.map(b => `
                    <tr>
                        <td>#${b.id}</td>
                        <td>
                            ${escapeHtml(b.user_name || 'Gast')}
                            <br><small style="color:var(--ink-muted)">${escapeHtml(b.user_email || '')}</small>
                        </td>
                        <td>${b.datum}</td>
                        <td>€ ${b.gesamt.toFixed(2)}</td>
                        <td style="font-size:0.78rem;color:var(--ink-soft)">
                            ${b.artikel.map(a => `${escapeHtml(a.artikel_name)}${a.konzentration ? ' (' + escapeHtml(a.konzentration) + ')' : ''}${a.ml ? ' ' + escapeHtml(a.ml) : ''} ×${a.menge}`).join(', ')}
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}