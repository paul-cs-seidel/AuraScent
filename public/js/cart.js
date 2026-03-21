let checkoutOriginalHTML = '';
const ML_ORDER = ['30ml','50ml','75ml','100ml','150ml','200ml'];

// ── WARENKORB LADEN ───────────────────────────────────────────
async function ladeWarenkorb() {
    try {
        const wk = await fetch('/api/warenkorb').then(r => r.json());
        renderWarenkorb(wk);
    } catch (e) {
        console.error('Warenkorb laden fehlgeschlagen:', e);
    }
}

// ── WARENKORB RENDERN ─────────────────────────────────────────
function renderWarenkorb(wk) {
    const items         = document.getElementById('cart-items');
    const footer        = document.getElementById('cart-footer');
    const count         = document.getElementById('cart-count');
    const gesamt        = document.getElementById('cart-total');
    const checkoutTotal = document.getElementById('checkout-total');

    const anzahl = wk.reduce((s, i) => s + i.menge, 0);
    const total  = wk.reduce((s, i) => s + i.preis * i.menge, 0);

    count.textContent = anzahl;
    anzahl > 0 ? count.classList.remove('hidden') : count.classList.add('hidden');

    items.innerHTML = '';

    if (!wk.length) {
        items.innerHTML = '<div class="cart-empty">Dein Warenkorb ist leer.</div>';
        footer.classList.add('hidden');
        verbergeCheckout();
        return;
    }

    footer.classList.remove('hidden');
    const totalStr = `€ ${total.toFixed(2)}`;
    gesamt.textContent = totalStr;
    if (checkoutTotal) checkoutTotal.textContent = totalStr;

    wk.forEach(item => {
        const div = document.createElement('div');
        div.className       = 'cart-item';
        div.dataset.variante = item.id;

        const sortiert = (item.geschwister || []).slice().sort((a, b) => {
            const ia = ML_ORDER.indexOf(a.ml);
            const ib = ML_ORDER.indexOf(b.ml);
            return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });

        const mlOpts = sortiert.map(g =>
            `<button class="cart-groesse-opt ${g.ml === item.ml ? 'aktiv' : ''}"
                onclick="aenderCartMl(${item.id},${g.id})">${g.ml}</button>`
        ).join('');

        const cartImg = item.bild_url || item.artikel_bild_url;
        div.innerHTML = `
            <div class="cart-item-thumb">
                ${cartImg ? `<img src="${escapeHtml(cartImg)}" alt="${escapeHtml(item.artikel_name)}" onerror="this.style.display='none';this.nextElementSibling.style.display=''">` : ''}
                <span class="cart-item-placeholder" ${cartImg ? 'style="display:none"' : ''}>${escapeHtml(item.artikel_name)}</span>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${escapeHtml(item.artikel_name)}</div>
                <div class="cart-item-details">
                    <span class="cart-item-konz">${escapeHtml(item.konzentration || '')}</span>
                    <div class="cart-groesse-row">${mlOpts}</div>
                </div>
            </div>
            <div class="cart-item-right">
                <span class="cart-item-preis">€ ${(item.preis * item.menge).toFixed(2)}</span>
                <div class="cart-menge-ctrl">
                    <button class="cart-menge-btn" onclick="aenderCartMenge(${item.id},-1)">−</button>
                    <span class="cart-menge-zahl">${item.menge}</span>
                    <button class="cart-menge-btn" onclick="aenderCartMenge(${item.id},+1)">+</button>
                </div>
            </div>
        `;
        items.appendChild(div);
    });
}

// ── DRAWER TOGGLE ─────────────────────────────────────────────
function toggleCart() {
    const drawer   = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    const isOpen   = drawer.classList.contains('cart-open');

    if (isOpen) {
        // Animate out
        drawer.style.transition = 'transform 0.35s var(--ease)';
        drawer.style.transform  = 'translateX(100%)';
        backdrop.style.transition = 'opacity 0.3s ease';
        backdrop.style.opacity    = '0';
        setTimeout(() => {
            drawer.classList.replace('cart-open', 'cart-closed');
            backdrop.classList.add('hidden');
            drawer.style.transition = '';
            drawer.style.transform  = '';
            backdrop.style.transition = '';
            backdrop.style.opacity    = '';
            document.body.style.overflow = '';
        }, 350);
    } else {
        drawer.classList.replace('cart-closed', 'cart-open');
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        ladeWarenkorb();
    }
}

// ── ARTIKEL ENTFERNEN (mit Animation) ─────────────────────────
function entfernenAnimiert(varianteId) {
    const items = document.getElementById('cart-items');

    items.querySelectorAll('.cart-item').forEach(zeile => {
        if (parseInt(zeile.dataset.variante) === varianteId) {
            zeile.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
            zeile.style.opacity    = '0';
            zeile.style.transform  = 'translateX(20px)';
            setTimeout(() => zeile.remove(), 150);
        }
    });

    setTimeout(() => {
        if (!items.querySelectorAll('.cart-item').length) {
            items.innerHTML = '<div class="cart-empty">Dein Warenkorb ist leer.</div>';
            document.getElementById('cart-footer').classList.add('hidden');
            document.getElementById('cart-count').classList.add('hidden');
        }
    }, 160);

    apiFetch(`/api/warenkorb/${varianteId}`, { method: 'DELETE' })
        .then(() => setTimeout(ladeWarenkorb, 200))
        .catch(e => console.error('Entfernen fehlgeschlagen:', e));
}

// ── MENGE ÄNDERN ─────────────────────────────────────────────
async function aenderCartMenge(varianteId, delta) {
    if (delta === -1) {
        const zeile = document.querySelector(`.cart-item[data-variante="${varianteId}"]`);
        const mengeEl = zeile?.querySelector('.cart-menge-zahl');
        const aktMenge = parseInt(mengeEl?.textContent || '1');
        if (aktMenge <= 1) {
            if (!confirm('Artikel aus dem Warenkorb entfernen?')) return;
            entfernenAnimiert(varianteId);
            return;
        }
    }
    await apiFetch('/api/warenkorb', {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ variante_id: varianteId, delta })
    });
    ladeWarenkorb();
}

// ── ML ÄNDERN ─────────────────────────────────────────────────
async function aenderCartMl(alteVarianteId, neueVarianteId) {
    if (alteVarianteId === neueVarianteId) return;
    await apiFetch('/api/warenkorb/variante', {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ variante_id: alteVarianteId, neue_variante_id: neueVarianteId })
    });
    ladeWarenkorb();
}

// ── CHECKOUT ─────────────────────────────────────────────────
function zeigeCheckout() {
    const panel = document.getElementById('checkout-panel');
    panel.classList.remove('checkout-hidden');
    panel.classList.add('checkout-visible');
}

function verbergeCheckout() {
    const panel = document.getElementById('checkout-panel');
    if (!panel) return;
    panel.classList.remove('checkout-visible');
    panel.classList.add('checkout-hidden');
}

async function bezahlen(methode) {
    const panel = document.getElementById('checkout-panel');
    if (!checkoutOriginalHTML) checkoutOriginalHTML = panel.innerHTML;
    const btn = document.querySelector(`.pay-${methode}`);
    if (btn) { btn.style.opacity = '0.6'; btn.style.pointerEvents = 'none'; }

    let res;
    try {
        res = await apiFetch('/api/bestellen', { method: 'POST' });
    } catch (e) {
        if (btn) { btn.style.opacity = ''; btn.style.pointerEvents = ''; }
        alert(e.body?.meldung || 'Verbindungsfehler. Bitte erneut versuchen.');
        return;
    }

    if (res.erfolg) {
        const labels = { apple: 'Apple Pay', card: 'Kreditkarte', paypal: 'PayPal' };
        document.getElementById('checkout-panel').innerHTML = `
            <div class="checkout-success">
                <div class="checkout-success-icon">✓</div>
                <h3>Bestellung aufgegeben!</h3>
                <p>Bestellung #${escapeHtml(String(res.bestellungId))} · ${escapeHtml(labels[methode] || methode)}</p>
                <button class="btn-primary" onclick="nachBestellung()">Fertig</button>
            </div>
        `;
    } else {
        if (btn) { btn.style.opacity = ''; btn.style.pointerEvents = ''; }
        alert(res.meldung || 'Bestellung fehlgeschlagen.');
    }
}

function nachBestellung() {
    const panel = document.getElementById('checkout-panel');
    if (checkoutOriginalHTML) panel.innerHTML = checkoutOriginalHTML;
    verbergeCheckout();
    ladeWarenkorb();
    setTimeout(() => toggleCart(), 300);
}