// ── ADMIN PANEL ───────────────────────────────────────────────
async function oeffneAdmin() {
    document.getElementById('admin-panel').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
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
}

function wechsleAdminTab(btn, tabId) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById(tabId).classList.remove('hidden');
}

// ── ARTIKEL ───────────────────────────────────────────────────
async function ladeAdminArtikel() {
    const container = document.getElementById('admin-artikel-liste');
    let artikel;
    try {
        artikel = await fetch('/api/admin/artikel').then(r => r.json());
    } catch { container.innerHTML = '<p>Laden fehlgeschlagen.</p>'; return; }
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr><th>ID</th><th>Name</th><th>Kategorie</th><th>Preis ab</th><th>Varianten</th><th>Aktion</th></tr>
            </thead>
            <tbody>
                ${artikel.map(a => `
                    <tr>
                        <td>${a.id}</td>
                        <td>${escapeHtml(a.name)}</td>
                        <td>${escapeHtml(a.kategorie_name)}</td>
                        <td>€ ${a.preis ? a.preis.toFixed(2) : '-'}</td>
                        <td>${a.varianten_count || 0}</td>
                        <td><button class="admin-del-btn" onclick="artikelLoeschen(${a.id})">Löschen</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function ladeAdminKategorien() {
    let kats;
    try {
        kats = await fetch('/api/admin/kategorien').then(r => r.json());
    } catch { return; }
    const sel  = document.getElementById('admin-kat');
    sel.innerHTML = '<option value="">Kategorie wählen</option>';
    kats.forEach(k => sel.innerHTML += `<option value="${k.id}">${escapeHtml(k.name)}</option>`);
}

async function artikelHinzufuegen() {
    const kat_id = document.getElementById('admin-kat').value;
    const name   = document.getElementById('admin-name').value.trim();
    const marke  = document.getElementById('admin-marke').value.trim();
    const desc   = document.getElementById('admin-desc').value.trim();
    const preis  = parseFloat(document.getElementById('admin-preis').value);
    const konz   = document.getElementById('admin-konz').value || 'Eau de Parfum';

    if (!kat_id || !name || !preis) return alert('Pflichtfelder ausfüllen!');

    await fetch('/api/admin/artikel', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kategorie_id: parseInt(kat_id), name, marke, beschreibung: desc, preis, konzentration: konz })
    });

    ['admin-name', 'admin-marke', 'admin-desc', 'admin-preis'].forEach(id =>
        document.getElementById(id).value = ''
    );
    await ladeAdminArtikel();
    alert('Artikel hinzugefügt! Seite neu laden um ihn im Shop zu sehen.');
}

async function artikelLoeschen(id) {
    if (!confirm('Artikel wirklich löschen?')) return;
    await fetch(`/api/admin/artikel/${id}`, { method: 'DELETE' });
    await ladeAdminArtikel();
}

// ── NUTZER ────────────────────────────────────────────────────
async function ladeAdminUsers() {
    const container = document.getElementById('admin-users-liste');
    let users;
    try {
        users = await fetch('/api/admin/users').then(r => r.json());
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
        bestellungen = await fetch('/api/admin/bestellungen').then(r => r.json());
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