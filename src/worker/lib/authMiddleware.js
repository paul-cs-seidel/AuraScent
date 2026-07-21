export async function istEingeloggt(c, next) {
    const session = c.get('session');
    if (!session.get('userId')) return c.json({ fehler: 'Nicht eingeloggt' }, 401);
    await next();
}

export async function istAdmin(c, next) {
    const session = c.get('session');
    const userId = session.get('userId');
    if (!userId) return c.json({ fehler: 'Nicht eingeloggt' }, 401);
    const user = await c.env.DB.prepare('SELECT rolle FROM users WHERE id = ?').bind(userId).first();
    if (!user || user.rolle !== 'admin') return c.json({ fehler: 'Kein Zugriff' }, 403);
    await next();
}
