const { db, generateSalt, hashPassword} = require('../database');
const {Router} = require("express");

function istEingeloggt(req, res, next) {
    if (!req.session.userId)
        return res.status(401).json({ fehler: 'Nicht eingeloggt' });
    next();
}

function istAdmin(req, res, next) {
    if (!req.session.userId)
        return res.status(401).json({ fehler: 'Nicht eingeloggt' });
    const user = db.prepare('SELECT rolle FROM users WHERE id = ?').get(req.session.userId);
    if (!user || user.rolle !== 'admin')
        return res.status(403).json({ fehler: 'Kein Zugriff' });
    next();
}

module.exports = { istEingeloggt, istAdmin };