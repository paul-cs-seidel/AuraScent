// @ts-check
/// <reference path="frontend.d.ts" />

/** @type {string} */
let checkoutOriginalHTML = '';

// ── WARENKORB LADEN ───────────────────────────────────────────
async function ladeWarenkorb() {
    try {
        const wk = await apiFetch('/api/warenkorb');
        renderWarenkorb(wk);
    } catch (e) {
        console.error('Warenkorb laden fehlgeschlagen:', e);
    }
}

// ── WARENKORB RENDERN ─────────────────────────────────────────
/** @param {WarenkorbItem[]} wk */
function renderWarenkorb(wk) {
    const items         = document.getElementById('cart-items');
    const footer        = document.getElementById('cart-footer');
    const count         = document.getElementById('cart-count');
    const gesamt        = document.getElementById('cart-total');
    const checkoutTotal = document.getElementById('checkout-total');

    const anzahl = wk.reduce((s, i) => s + i.menge, 0);
    const total  = wk.reduce((s, i) => s + i.preis * i.menge, 0);

    count.textContent = String(anzahl);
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
        div.dataset.variante = String(item.id);

        const sortiert = (item.geschwister || []).slice().sort((a, b) => {
            const ia = ML_SIZES.indexOf(a.ml);
            const ib = ML_SIZES.indexOf(b.ml);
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
                    <button class="cart-menge-btn${item.menge >= (item.verfuegbar ?? item.bestand) ? ' cart-menge-btn-max' : ''}" onclick="aenderCartMenge(${item.id},+1)"${item.menge >= (item.verfuegbar ?? item.bestand) ? ' disabled' : ''}>+</button>
                </div>
                ${typeof item.verfuegbar === 'number' && item.verfuegbar <= 3 && item.verfuegbar > 0 ? `<span class="cart-stock-hint">Nur noch ${item.verfuegbar} verfügbar</span>` : ''}
            </div>
        `;
        items.appendChild(div);
    });
}

// ── DRAWER TOGGLE ─────────────────────────────────────────────
function toggleCart() {
    toggleDrawer('cart-drawer', 'cart-backdrop', 'cart-open', 'cart-closed', {
        animate: true,
        onOpen: () => ladeWarenkorb()
    });
}

// ── ARTIKEL ENTFERNEN (mit Animation) ─────────────────────────
/** @param {number} varianteId */
async function entfernenAnimiert(varianteId) {
    const items = document.getElementById('cart-items');

    items.querySelectorAll('.cart-item').forEach(zeile => {
        if (parseInt(zeile.dataset.variante, 10) === varianteId) {
            zeile.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
            zeile.style.opacity    = '0';
            zeile.style.transform  = 'translateX(20px)';
            setTimeout(() => zeile.remove(), 150);
        }
    });

    try {
        await apiFetch(`/api/warenkorb/${varianteId}`, { method: 'DELETE' });
    } catch (e) {
        console.error('Entfernen fehlgeschlagen:', e);
    }
    // Tiny delay for animation, then reload definitive state
    setTimeout(ladeWarenkorb, 200);
}

// ── MENGE ÄNDERN ─────────────────────────────────────────────
/**
 * @param {number} varianteId
 * @param {number} delta
 */
async function aenderCartMenge(varianteId, delta) {
    if (delta === -1) {
        const zeile = document.querySelector(`.cart-item[data-variante="${varianteId}"]`);
        const mengeEl = zeile?.querySelector('.cart-menge-zahl');
        const aktMenge = parseInt(mengeEl?.textContent || '1', 10);
        if (aktMenge <= 1) {
            if (!await showConfirm('Artikel aus dem Warenkorb entfernen?', { confirmText: 'Entfernen', danger: true })) return;
            entfernenAnimiert(varianteId);
            return;
        }
    }
    try {
        await apiFetch('/api/warenkorb', {
            method:  'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: varianteId, delta })
        });
    } catch (e) {
        console.error('Menge ändern fehlgeschlagen:', e);
        if (e.body?.fehler) showAlert(e.body.fehler, { type: 'warn' });
    }
    ladeWarenkorb();
}

// ── ML ÄNDERN ─────────────────────────────────────────────────
/**
 * @param {number} alteVarianteId
 * @param {number} neueVarianteId
 */
async function aenderCartMl(alteVarianteId, neueVarianteId) {
    if (alteVarianteId === neueVarianteId) return;
    try {
        await apiFetch('/api/warenkorb/variante', {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ variante_id: alteVarianteId, neue_variante_id: neueVarianteId })
        });
    } catch (e) {
        console.error('ML ändern fehlgeschlagen:', e);
    }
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

/** @param {string} methode */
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
        showAlert(e.body?.meldung || 'Verbindungsfehler. Bitte erneut versuchen.', { type: 'warn' });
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
        showAlert(res.meldung || 'Bestellung fehlgeschlagen.', { type: 'warn' });
    }
}

function nachBestellung() {
    const panel = document.getElementById('checkout-panel');
    if (checkoutOriginalHTML) panel.innerHTML = checkoutOriginalHTML;
    verbergeCheckout();
    ladeWarenkorb();
    setTimeout(() => toggleCart(), 300);
}