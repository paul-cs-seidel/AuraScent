const { db, hashPassword, GROESSEN_MAP } = require('./database');

function seed() {
    const anzahl = db.prepare('SELECT COUNT(*) as c FROM kategorien').get();
    if (anzahl.c > 0) return;

    const insK = db.prepare('INSERT INTO kategorien (name,slug,groessen_typ,highlight_titel,highlight_text,highlight_farbe) VALUES (?,?,?,?,?,?)');
    const insA = db.prepare('INSERT INTO artikel (kategorie_id,name,beschreibung) VALUES (?,?,?)');
    const insV = db.prepare('INSERT INTO artikel_varianten (artikel_id,farbe,groesse,preis,bestand) VALUES (?,?,?,?,?)');

    function addArtikel(katId, groessenTyp, name, beschreibung, preis, farben) {
        const aid = insA.run(katId, name, beschreibung).lastInsertRowid;
        const groessen = GROESSEN_MAP[groessenTyp] || ['One Size'];
        for (const farbe of farben) {
            for (const groesse of groessen) {
                insV.run(aid, farbe, groesse, preis, 10);
            }
        }
        return aid;
    }

    // T-Shirts
    const ts = insK.run('T-Shirts','tshirts','kleidung','Essentials. Neu gedacht.','Zeitlose Basics aus Bio-Baumwolle – gefertigt für jeden Tag.','#F5F0E8').lastInsertRowid;
    addArtikel(ts,'kleidung','Classic White','Reines Weiß, luftig und leicht',19.99,['#F5F5F0','#E8E8E0']);
    addArtikel(ts,'kleidung','Midnight Black','Slim-Fit in tiefem Schwarz',22.99,['#1C1C1E','#2C2C2E']);
    addArtikel(ts,'kleidung','Ocean Blue','Entspannter Fit, lebendige Farbe',22.99,['#6BA3C8','#4A80A8','#8ABCD8']);
    addArtikel(ts,'kleidung','Sage Green','Sanftes Grün aus Öko-Baumwolle',24.99,['#8FAF86','#6A9060','#B0C8A8']);
    addArtikel(ts,'kleidung','Dusty Rose','Zarter Rosaton, oversized Schnitt',24.99,['#D4948A','#C07870','#E4B0A8']);
    addArtikel(ts,'kleidung','Vintage Wash','Used-Look mit weichem Griff',27.99,['#B8A888','#987858','#D4C4A4']);
    addArtikel(ts,'kleidung','Stripe Essential','Klassische Streifen, moderne Passform',29.99,['#4A5A7A','#F5F5F0']);

    // Hosen
    const ho = insK.run('Hosen','hosen','kleidung','Hosen für jeden Anlass.','Von der Jeans bis zum Leinenbeige – gefertigt für jede Situation.','#EEF0F5').lastInsertRowid;
    addArtikel(ho,'kleidung','Slim Jeans Indigo','Klassische Slim-Fit, Indigo-Waschung',59.99,['#3A4A6A','#5A6A8A','#2A3A5A']);
    addArtikel(ho,'kleidung','Wide Leg Jeans','Weiter Schnitt, lässiger Look',69.99,['#6A7A9A','#4A5A7A']);
    addArtikel(ho,'kleidung','Black Skinny','Eng anliegend, vielseitig kombinierbar',54.99,['#1C1C1E']);
    addArtikel(ho,'kleidung','Chino Sand','Leichter Chino, sanftes Beige',49.99,['#D4C4A0','#C4B490','#E4D4B0']);
    addArtikel(ho,'kleidung','Cargo Olive','Praktische Cargohose, Olivgrün',64.99,['#7A8A68','#5A6A48','#9AAA88']);
    addArtikel(ho,'kleidung','Jogger Anthrazit','Komfortabler Jogger für jeden Tag',44.99,['#5A5A60','#3A3A40','#7A7A80']);
    addArtikel(ho,'kleidung','Linen Trousers','Luftige Leinenhose für warme Tage',59.99,['#E0D4BC','#C8BC9C','#D8C8A4']);

    // Jacken
    const ja = insK.run('Jacken','jacken','kleidung','Die perfekte Jacke. Für jede Saison.','Von leichtem Bomber bis zum wärmenden Parka.','#EEF0F5').lastInsertRowid;
    addArtikel(ja,'kleidung','Down Parka','Warmer Daunenparker für den Winter',149.99,['#1C1C1E','#2A3A5A','#3A2A1A']);
    addArtikel(ja,'kleidung','Denim Jacket','Klassische Jeansjacke, ungebleicht',89.99,['#5A7AAA','#3A5A8A','#7A9ACA']);
    addArtikel(ja,'kleidung','Bomber Sage','Leichter Bomber in Salbeigrün',99.99,['#8A9A80','#6A7A60','#AABAA0']);
    addArtikel(ja,'kleidung','Trench Camel','Eleganter Trenchcoat in Camel',139.99,['#C8A870','#A88850','#E8C890']);
    addArtikel(ja,'kleidung','Fleece Grey','Weiche Fleece-Jacke für kühle Tage',74.99,['#A0A0AA','#808088','#C0C0C8']);
    addArtikel(ja,'kleidung','Rain Jacket Navy','Wasserdichte Regenjacke',119.99,['#2A3A5A','#1A2A4A','#3A4A6A']);
    addArtikel(ja,'kleidung','Overshirt Rust','Hemd-Jacke in warmem Rostrot',84.99,['#C0603A','#A04A28','#D07050']);

    // Schuhe
    const sc = insK.run('Schuhe','schuhe','schuhe','Dein nächster Schritt.','Sneaker, Chelsea-Boots und mehr.','#F0F0F0').lastInsertRowid;
    addArtikel(sc,'schuhe','White Leather Sneaker','Cleaner Leder-Sneaker, zeitloser Look',89.99,['#F5F5F0','#E5E5E0']);
    addArtikel(sc,'schuhe','Chunky Runner','Voluminöser Runner in Schwarz',99.99,['#1C1C1E','#2C2C2E','#3A3A3E']);
    addArtikel(sc,'schuhe','Low-Top Canvas','Leichter Canvas-Sneaker',59.99,['#F0EEE8','#E0DED8','#D0CECC']);
    addArtikel(sc,'schuhe','Chelsea Boot Brown','Klassischer Chelsea-Boot',119.99,['#7A5A3A','#5A3A1A','#9A7A5A']);
    addArtikel(sc,'schuhe','Platform Loafer','Erhöhter Loafer in Hellbraun',94.99,['#C4A070','#A48050','#E4C090']);
    addArtikel(sc,'schuhe','Sock Runner','Ultraleichter Sock-Runner',79.99,['#9A9AA0','#7A7A80','#BABAC0']);
    addArtikel(sc,'schuhe','Desert Boot Sand','Klassischer Desert-Boot',84.99,['#D4C4A0','#C4B490','#E4D4B0']);

    // Caps & Hüte
    const ca = insK.run('Caps & Hüte','caps','einheitsgroesse','Kopfbedeckungen. Neu definiert.','Von Snapback bis Bucket-Hat – für jeden Look.','#E8F0F5').lastInsertRowid;
    addArtikel(ca,'einheitsgroesse','Snapback Navy','Klassischer Snapback, verstellbar',29.99,['#2A3A5A','#1A2A4A','#3A4A6A']);
    addArtikel(ca,'einheitsgroesse','Dad Hat Beige','Entspannter Dad-Hat',24.99,['#D4C4A0','#C4B490','#E4D4B0']);
    addArtikel(ca,'einheitsgroesse','Bucket Hat Black','Trendiger Bucket-Hat',27.99,['#1C1C1E','#2C2C2E']);
    addArtikel(ca,'einheitsgroesse','Fitted Cap Olive','Strukturierte Fitted Cap',34.99,['#7A8A68','#5A6A48','#9AAA88']);
    addArtikel(ca,'einheitsgroesse','Beanie Charcoal','Weiche Strickmütze',19.99,['#4A4A50','#2A2A30','#6A6A70']);
    addArtikel(ca,'einheitsgroesse','Baseball Cap White','Cleaner Baseball-Cap',24.99,['#F5F5F0','#E5E5E0']);
    addArtikel(ca,'einheitsgroesse','Trucker Cap Rust','Netz-Trucker in Rostrot',29.99,['#C0603A','#A04A28','#D07050']);

    // Pullover
    const pu = insK.run('Pullover','pullover','kleidung','Wärme, die man spürt.','Weiche Strickpullover und Hoodies für jede Jahreszeit.','#F0EEF5').lastInsertRowid;
    addArtikel(pu,'kleidung','Crewneck Grey','Klassischer Crewneck, weich und warm',49.99,['#9A9AA0','#7A7A80','#BABAC0']);
    addArtikel(pu,'kleidung','Hoodie Black','Oversized Hoodie mit Kängurutasche',59.99,['#1C1C1E','#2C2C2E']);
    addArtikel(pu,'kleidung','Knit Sweater Cream','Feiner Strickpullover in Creme',69.99,['#E8DEC8','#D8CEB8','#F8EED8']);
    addArtikel(pu,'kleidung','Quarter Zip Navy','Sportlicher Quarter-Zip',54.99,['#2A3A5A','#1A2A4A']);
    addArtikel(pu,'kleidung','Cardigan Sage','Offener Cardigan in Salbeigrün',74.99,['#8A9A80','#6A7A60','#AABAA0']);
    addArtikel(pu,'kleidung','Hoodie Dusty Rose','Weicher Hoodie in Rosa',59.99,['#D4948A','#C07870','#E4B0A8']);
    addArtikel(pu,'kleidung','Turtleneck Camel','Rollkragenpullover in Camel',79.99,['#C8A870','#A88850','#E8C890']);

    console.log('✅ Seed: Kategorien + Artikel + Varianten eingefügt');
}

function seedAdmin() {
    const vorhanden = db.prepare("SELECT id FROM users WHERE email = 'admin@shop.de'").get();
    const hash = hashPassword('admin123');
    if (vorhanden) {
        db.prepare('UPDATE users SET salt = ?, passwort = ? WHERE id = ?').run('', hash, vorhanden.id);
        return;
    }
    db.prepare('INSERT INTO users (name,email,salt,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?,?)')
        .run('Admin', 'admin@shop.de', '', hash, 'admin', new Date().toISOString().split('T')[0]);
    console.log('✅ Seed: Admin-User erstellt (admin@shop.de / admin123)');
}

module.exports = { seed, seedAdmin };