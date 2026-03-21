import { Request, Response, NextFunction } from 'express';
import { db } from '../database';

export function istEingeloggt(req: Request, res: Response, next: NextFunction): void {
    if (!req.session.userId) {
        res.status(401).json({ fehler: 'Nicht eingeloggt' });
        return;
    }
    next();
}

export function istAdmin(req: Request, res: Response, next: NextFunction): void {
    if (!req.session.userId) {
        res.status(401).json({ fehler: 'Nicht eingeloggt' });
        return;
    }
    const user = db.prepare('SELECT rolle FROM users WHERE id = ?').get(req.session.userId) as { rolle: string } | undefined;
    if (!user || user.rolle !== 'admin') {
        res.status(403).json({ fehler: 'Kein Zugriff' });
        return;
    }
    next();
}
