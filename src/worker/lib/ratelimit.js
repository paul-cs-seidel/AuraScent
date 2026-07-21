// KV-basiertes Login-Rate-Limiting (ersetzt die In-Memory-Map aus authRoutes.js —
// eine Map pro Prozess funktioniert nicht über verteilte Worker-Isolates hinweg).

const MAX_ATTEMPTS = 5;
const WINDOW_SECONDS = 15 * 60; // 15 Minuten

export async function rateLimitLogin(c, next) {
    const kv = c.env.SESSIONS;
    const ip = c.req.header('CF-Connecting-IP') || 'unknown';
    const key = `ratelimit:login:${ip}`;

    const raw = await kv.get(key);
    const count = raw ? parseInt(raw, 10) : 0;

    if (count >= MAX_ATTEMPTS) {
        return c.json({ erfolg: false, meldung: 'Zu viele Versuche. Bitte 15 Minuten warten.' }, 429);
    }

    await kv.put(key, String(count + 1), { expirationTtl: WINDOW_SECONDS });
    await next();
}
