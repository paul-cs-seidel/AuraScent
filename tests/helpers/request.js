import { env } from 'cloudflare:test';
import app from '../../src/worker/app.js';

function extractCookie(res) {
    const setCookie = res.headers.get('set-cookie');
    return setCookie ? setCookie.split(';')[0] : null;
}

/** GET /api/csrf-token aufrufen und Cookie + Token für Folge-Requests zurückgeben */
export async function getCsrf(cookie) {
    const headers = new Headers();
    if (cookie) headers.set('Cookie', cookie);
    const res = await app.request('/api/csrf-token', { headers }, env);
    const newCookie = extractCookie(res) || cookie || null;
    const { token } = await res.json();
    return { cookie: newCookie, token };
}

let _ipCounter = 0;

/**
 * Request gegen die Hono-App fahren (kein echter HTTP-Server nötig).
 * Gibt { status, body, cookie } zurück; cookie wird für Folge-Requests weitergereicht.
 * Jeder Call bekommt standardmäßig eine eigene CF-Connecting-IP, damit Tests sich nicht
 * gegenseitig ins Login-Rate-Limiting laufen (analog zum X-Forwarded-For-Trick der alten Tests).
 */
export async function apiRequest(method, path, { body, cookie, csrf, ip } = {}) {
    const headers = new Headers({ 'Content-Type': 'application/json' });
    if (cookie) headers.set('Cookie', cookie);
    if (csrf) headers.set('X-CSRF-Token', csrf);
    headers.set('CF-Connecting-IP', ip || `10.0.0.${(++_ipCounter % 254) + 1}`);

    const init = { method, headers };
    if (body !== undefined) init.body = JSON.stringify(body);

    const res = await app.request(path, init, env);
    let json = null;
    try { json = await res.json(); } catch { /* kein JSON-Body */ }

    return { status: res.status, body: json, cookie: extractCookie(res) || cookie || null };
}
