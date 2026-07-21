import bcrypt from 'bcryptjs';

export const ML_OPTIONEN = ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'];
export const KONZENTRATIONEN = ['Eau de Cologne', 'Eau de Toilette', 'Eau de Parfum', 'Parfum', 'Elixir'];

export const RESERVATION_TTL_MS = 15 * 60 * 1000;

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export function validatePassword(password) {
    if (!password || password.length < PASSWORD_MIN_LENGTH) {
        return 'Passwort muss mindestens 8 Zeichen haben.';
    }
    if (!PASSWORD_REGEX.test(password)) {
        return 'Passwort muss Groß-, Kleinbuchstaben und eine Zahl enthalten.';
    }
    return null;
}

export function hashPassword(password) {
    return bcrypt.hashSync(password, 12);
}

export function verifyPassword(password, hash) {
    if (!hash.startsWith('$2')) return false; // Reject legacy hashes
    return bcrypt.compareSync(password, hash);
}

/** Abgelaufene Reservierungen löschen */
export async function cleanupReservierungen(DB) {
    const cutoff = new Date(Date.now() - RESERVATION_TTL_MS).toISOString();
    await DB.prepare('DELETE FROM reservierungen WHERE erstellt_am < ?').bind(cutoff).run();
}

/** Verfügbaren Bestand berechnen (Bestand minus aktive Reservierungen) */
export async function verfuegbarerBestand(DB, varianteId) {
    await cleanupReservierungen(DB);
    const row = await DB.prepare(`
        SELECT v.bestand - COALESCE(SUM(r.menge), 0) as verfuegbar
        FROM artikel_varianten v
        LEFT JOIN reservierungen r ON r.variante_id = v.id
        WHERE v.id = ?
    `).bind(varianteId).first();
    return row ? Math.max(0, row.verfuegbar) : 0;
}

/** Verfügbaren Bestand für eine Session (eigene Reservierung nicht abgezogen) */
export async function verfuegbarerBestandFuerSession(DB, varianteId, sessionId) {
    await cleanupReservierungen(DB);
    const row = await DB.prepare(`
        SELECT v.bestand - COALESCE(SUM(CASE WHEN r.session_id != ? THEN r.menge ELSE 0 END), 0) as verfuegbar
        FROM artikel_varianten v
        LEFT JOIN reservierungen r ON r.variante_id = v.id
        WHERE v.id = ?
    `).bind(sessionId, varianteId).first();
    return row ? Math.max(0, row.verfuegbar) : 0;
}
