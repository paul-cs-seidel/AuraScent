const { db } = require('./src/database');

const insA = db.prepare(
  'INSERT INTO artikel (kategorie_id,name,marke,beschreibung,duftfamilie,geschlecht,kopfnoten,herznoten,basisnoten,grad_farbe,bild_url) VALUES (?,?,?,?,?,?,?,?,?,?,?)'
);
const insV = db.prepare(
  'INSERT INTO artikel_varianten (artikel_id,konzentration,ml,preis,bestand,bild_url) VALUES (?,?,?,?,?,?)'
);

// Check if already exist
const hero = db.prepare("SELECT id FROM artikel WHERE name='Burberry Hero' AND marke='Burberry'").get();
const paradoxe = db.prepare("SELECT id FROM artikel WHERE name='Paradoxe Le Parfum' AND marke='Prada'").get();

if (!hero) {
  const id = insA.run(5, 'Burberry Hero', 'Burberry',
    'Staerke und Subtilitaet vereint \u2013 ein moderner Duft voller Gegensaetze.',
    'Holzig Aromatisch', 'Herren',
    'Bergamotte, Schwarzer Pfeffer, Wacholder',
    'Zedernholz-Trio (Virginia, Atlas, Himalaya)',
    'Schwarzer Pfeffer, Benzoe, Kakao',
    '#F3EDE8', null
  ).lastInsertRowid;
  insV.run(id, 'Eau de Toilette', '50ml', 72, 10, null);
  insV.run(id, 'Eau de Toilette', '100ml', 100, 10, null);
  insV.run(id, 'Eau de Toilette', '150ml', 130, 10, null);
  insV.run(id, 'Eau de Parfum', '50ml', 85, 10, null);
  insV.run(id, 'Eau de Parfum', '100ml', 120, 10, null);
  insV.run(id, 'Eau de Parfum', '150ml', 155, 10, null);
  console.log('Burberry Hero added, id:', id);
} else {
  console.log('Burberry Hero already exists, id:', hero.id);
}

if (!paradoxe) {
  const id = insA.run(6, 'Paradoxe Le Parfum', 'Prada',
    'Intensiv und suechtig machend \u2013 sinnliche Blueten auf cremigem Sandelholz.',
    'Amber Blumig', 'Damen',
    'Nerolioel, Orangenblueten-Absolut',
    'Gesalzener Pistazienakkord',
    'Cremiger Sandelholzakkord, Amber',
    '#F8EDF2', null
  ).lastInsertRowid;
  insV.run(id, 'Parfum', '30ml', 80, 10, null);
  insV.run(id, 'Parfum', '50ml', 115, 10, null);
  insV.run(id, 'Parfum', '90ml', 155, 10, null);
  console.log('Paradoxe Le Parfum added, id:', id);
} else {
  console.log('Paradoxe Le Parfum already exists, id:', paradoxe.id);
}
