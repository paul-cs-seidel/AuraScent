// KV-gestützte Session: ersetzt express-session + session-file-store.
// Cookie "sid" enthält eine zufällige Session-ID plus HMAC-Signatur (SESSION_SECRET),
// die eigentlichen Daten (userId, warenkorb, _csrf) liegen in KV unter "session:<id>".

const COOKIE_NAME = 'sid';
const SESSION_TTL_SECONDS = 86400;

function base64UrlEncode(bytes) {
    let bin = '';
    for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const bin = atob(str);
    return Uint8Array.from(bin, c => c.charCodeAt(0));
}

async function hmacKey(secret) {
    return crypto.subtle.importKey(
        'raw', new TextEncoder().encode(secret),
        { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']
    );
}

async function sign(id, secret) {
    const key = await hmacKey(secret);
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(id));
    return `${id}.${base64UrlEncode(sig)}`;
}

async function verify(token, secret) {
    const idx = token.lastIndexOf('.');
    if (idx < 1) return null;
    const id = token.slice(0, idx);
    const sig = token.slice(idx + 1);
    try {
        const key = await hmacKey(secret);
        const valid = await crypto.subtle.verify('HMAC', key, base64UrlToBytes(sig), new TextEncoder().encode(id));
        return valid ? id : null;
    } catch {
        return null;
    }
}

function parseCookies(header) {
    const out = {};
    if (!header) return out;
    for (const part of header.split(';')) {
        const idx = part.indexOf('=');
        if (idx < 0) continue;
        out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
    return out;
}

function newSessionId() {
    return base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)));
}

function isSecure(c) {
    return new URL(c.req.url).protocol === 'https:';
}

export class Session {
    constructor(c, kv, secret, id, data) {
        this.c = c;
        this.kv = kv;
        this.secret = secret;
        this.id = id;
        this.data = data;
        this._destroyed = false;
        // Nur speichern, wenn tatsächlich etwas geändert wurde (entspricht express-session
        // resave:false + saveUninitialized:false — anonymes Browsen erzeugt keine Session).
        this.dirty = false;
    }

    static async load(c) {
        const kv = c.env.SESSIONS;
        const secret = c.env.SESSION_SECRET;
        const cookies = parseCookies(c.req.header('Cookie'));
        const token = cookies[COOKIE_NAME];
        const id = token ? await verify(token, secret) : null;
        let data = null;
        if (id) {
            const raw = await kv.get(`session:${id}`);
            if (raw) data = JSON.parse(raw);
        }
        if (data) return new Session(c, kv, secret, id, data);
        return new Session(c, kv, secret, newSessionId(), {});
    }

    get(key) { return this.data[key]; }
    set(key, value) { this.data[key] = value; this.dirty = true; }

    ensureCsrfToken() {
        if (!this.data._csrf) {
            this.data._csrf = base64UrlEncode(crypto.getRandomValues(new Uint8Array(32)));
            this.dirty = true;
        }
        return this.data._csrf;
    }

    /** Neue Session-ID vergeben (Session-Fixation verhindern), restliche Daten bleiben erhalten */
    async regenerate() {
        await this.kv.delete(`session:${this.id}`);
        this.id = newSessionId();
        this.dirty = true;
    }

    async destroy() {
        await this.kv.delete(`session:${this.id}`);
        this.data = {};
        this._destroyed = true;
        this.dirty = true;
    }

    /** Falls verändert: in KV persistieren und Set-Cookie-Header auf der Response setzen */
    async saveIfDirty() {
        if (!this.dirty) return;
        const secureFlag = isSecure(this.c) ? '; Secure' : '';
        if (this._destroyed) {
            this.c.header('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`);
            return;
        }
        await this.kv.put(`session:${this.id}`, JSON.stringify(this.data), { expirationTtl: SESSION_TTL_SECONDS });
        const token = await sign(this.id, this.secret);
        this.c.header('Set-Cookie', `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`);
    }
}
