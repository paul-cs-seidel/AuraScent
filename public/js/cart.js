// ── WARENKORB LADEN ───────────────────────────────────────────
async function ladeWarenkorb() {
    const wk = await fetch('/api/warenkorb').then(r => r.json());
    renderWarenkorb(wk);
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
        div.className    = 'cart-item';
        div.dataset.name = item.name;

        // Name aufteilen: "Artikelname (Größe, Farbe)"
        const match       = item.name.match(/^(.*?)(?:\s*\(([^,]+),\s*(.+)\))?$/);
        const artikelName = match ? match[1] : item.name;
        const groesse     = match?.[2] || '';
        const farbInfo    = match?.[3] || '';
        const encodedName = item.name.replace(/'/g, '\\x27');

        const groessenOpts = ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(g =>
            `<button class="cart-groesse-opt ${g === groesse ? 'aktiv' : ''}"
                onclick="aenderCartGroesse(${item.id},'${encodedName}','${farbInfo}','${artikelName.replace(/'/g, '\\x27')}','${g}')">${g}</button>`
        ).join('');

        div.innerHTML = `
            <div class="cart-item-color" style="background:${farbInfo || '#DDDDE0'}"></div>
            <div class="cart-item-info">
                <div class="cart-item-name">${artikelName}</div>
                <div class="cart-item-details">
                    <div class="cart-groesse-row">${groessenOpts}</div>
                </div>
            </div>
            <div class="cart-item-right">
                <span class="cart-item-preis">€ ${(item.preis * item.menge).toFixed(2)}</span>
                <div class="cart-menge-ctrl">
                    <button class="cart-menge-btn" onclick="aenderCartMenge(${item.id},'${encodedName}',-1)">−</button>
                    <span class="cart-menge-zahl">${item.menge}</span>
                    <button class="cart-menge-btn" onclick="aenderCartMenge(${item.id},'${encodedName}',+1)">+</button>
                </div>
                <button class="cart-remove" onclick="entfernen(${item.id},'${encodedName}')">✕</button>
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
        drawer.classList.replace('cart-open', 'cart-closed');
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    } else {
        drawer.classList.replace('cart-closed', 'cart-open');
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        ladeWarenkorb();
    }
}

// ── ARTIKEL ENTFERNEN (optimistisch) ─────────────────────────
function entfernen(id, name) {
    const items    = document.getElementById('cart-items');
    let entfernt   = false;

    items.querySelectorAll('.cart-item').forEach(zeile => {
        if (!entfernt && zeile.dataset.name === name) {
            zeile.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
            zeile.style.opacity    = '0';
            zeile.style.transform  = 'translateX(20px)';
            setTimeout(() => zeile.remove(), 150);
            entfernt = true;
        }
    });

    setTimeout(() => {
        if (!items.querySelectorAll('.cart-item').length) {
            items.innerHTML = '<div class="cart-empty">Dein Warenkorb ist leer.</div>';
            document.getElementById('cart-footer').classList.add('hidden');
            document.getElementById('cart-count').classList.add('hidden');
        }
    }, 160);

    fetch(`/api/warenkorb/${id}?name=${encodeURIComponent(name || '')}`, { method: 'DELETE' })
        .then(() => ladeWarenkorb());
}

// ── MENGE ÄNDERN ─────────────────────────────────────────────
async function aenderCartMenge(id, name, delta) {
    await fetch('/api/warenkorb', {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ id, name, delta })
    });
    ladeWarenkorb();
}

// ── GRÖßE ÄNDERN ─────────────────────────────────────────────
async function aenderCartGroesse(id, alterName, farbe, artikelName, neueGroesse) {
    const neuerName = `${artikelName} (${neueGroesse}, ${farbe})`;
    const alterNameDecoded = alterName.replace(/\\x27/g, "'");
    if (alterNameDecoded === neuerName) return;

    const wk   = await fetch('/api/warenkorb').then(r => r.json());
    const item  = wk.find(i => i.id === id && i.name === alterNameDecoded);
    const menge = item?.menge || 1;

    await fetch(`/api/warenkorb/${id}?name=${encodeURIComponent(alterNameDecoded)}`, { method: 'DELETE' });

    for (let i = 0; i < menge; i++) {
        await fetch('/api/warenkorb', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ id, name: neuerName, preis: item?.preis || 0 })
        });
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

async function bezahlen(methode) {
    const btn = document.querySelector(`.pay-${methode}`);
    if (btn) { btn.style.opacity = '0.6'; btn.style.pointerEvents = 'none'; }

    await new Promise(r => setTimeout(r, 900));

    const res = await fetch('/api/bestellen', { method: 'POST' }).then(r => r.json());

    if (res.erfolg) {
        const labels = { apple: 'Apple Pay', card: 'Kreditkarte', paypal: 'PayPal' };
        document.getElementById('checkout-panel').innerHTML = `
            <div class="checkout-success">
                <div class="checkout-success-icon">✓</div>
                <h3>Bestellung aufgegeben!</h3>
                <p>Bestellung #${res.bestellungId} · ${labels[methode]}</p>
                <button class="btn-primary" onclick="nachBestellung()">Fertig</button>
            </div>
        `;
    } else {
        if (btn) { btn.style.opacity = ''; btn.style.pointerEvents = ''; }
        alert(`❌ ${res.meldung}`);
    }
}

function nachBestellung() {
    verbergeCheckout();
    ladeWarenkorb();
    setTimeout(() => toggleCart(), 300);
}