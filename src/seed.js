const { db, hashPassword, generateSalt } = require('./database');

function seed() {
    const anzahl = db.prepare('SELECT COUNT(*) as c FROM kategorien').get();
    if (anzahl.c > 0) return; // schon befüllt

    const k = db.prepare('INSERT INTO kategorien (name,slug,highlight_titel,highlight_text,highlight_farbe) VALUES (?,?,?,?,?)');
    const a = db.prepare('INSERT INTO artikel (kategorie_id,name,beschreibung,preis,farben) VALUES (?,?,?,?,?)');

    const ts = k.run('T-Shirts','tshirts','Essentials. Neu gedacht.','Zeitlose Basics aus Bio-Baumwolle – gefertigt für jeden Tag.','#F5F0E8').lastInsertRowid;
    a.run(ts,'Classic White','Reines Weiß, luftig und leicht',19.99,JSON.stringify(['#F5F5F0','#E8E8E0']));
    a.run(ts,'Midnight Black','Slim-Fit in tiefem Schwarz',22.99,JSON.stringify(['#1C1C1E','#2C2C2E']));
    a.run(ts,'Ocean Blue','Entspannter Fit, lebendige Farbe',22.99,JSON.stringify(['#6BA3C8','#4A80A8','#8ABCD8']));
    a.run(ts,'Sage Green','Sanftes Grün aus Öko-Baumwolle',24.99,JSON.stringify(['#8FAF86','#6A9060','#B0C8A8']));
    a.run(ts,'Dusty Rose','Zarter Rosaton, oversized Schnitt',24.99,JSON.stringify(['#D4948A','#C07870','#E4B0A8']));
    a.run(ts,'Vintage Wash','Used-Look mit weichem Griff',27.99,JSON.stringify(['#B8A888','#987858','#D4C4A4']));
    a.run(ts,'Stripe Essential','Klassische Streifen, moderne Passform',29.99,JSON.stringify(['#4A5A7A','#F5F5F0']));

    const ho = k.run('Hosen','hosen','Hosen für jeden Anlass.','Von der Jeans bis zum Leinenbeige – gefertigt für jede Situation.','#EEF0F5').lastInsertRowid;
    a.run(ho,'Slim Jeans Indigo','Klassische Slim-Fit, Indigo-Waschung',59.99,JSON.stringify(['#3A4A6A','#5A6A8A','#2A3A5A']));
    a.run(ho,'Wide Leg Jeans','Weiter Schnitt, lässiger Look',69.99,JSON.stringify(['#6A7A9A','#4A5A7A']));
    a.run(ho,'Black Skinny','Eng anliegend, vielseitig kombinierbar',54.99,JSON.stringify(['#1C1C1E']));
    a.run(ho,'Chino Sand','Leichter Chino, sanftes Beige',49.99,JSON.stringify(['#D4C4A0','#C4B490','#E4D4B0']));
    a.run(ho,'Cargo Olive','Praktische Cargohose, Olivgrün',64.99,JSON.stringify(['#7A8A68','#5A6A48','#9AAA88']));
    a.run(ho,'Jogger Anthrazit','Komfortabler Jogger für jeden Tag',44.99,JSON.stringify(['#5A5A60','#3A3A40','#7A7A80']));
    a.run(ho,'Linen Trousers','Luftige Leinenhose für warme Tage',59.99,JSON.stringify(['#E0D4BC','#C8BC9C','#D8C8A4']));

    const ja = k.run('Jacken','jacken','Die perfekte Jacke. Für jede Saison.','Von leichtem Bomber bis zum wärmenden Parka.','#EEF0F5').lastInsertRowid;
    a.run(ja,'Down Parka','Warmer Daunenparker für den Winter',149.99,JSON.stringify(['#1C1C1E','#2A3A5A','#3A2A1A']));
    a.run(ja,'Denim Jacket','Klassische Jeansjacke, ungebleicht',89.99,JSON.stringify(['#5A7AAA','#3A5A8A','#7A9ACA']));
    a.run(ja,'Bomber Sage','Leichter Bomber in Salbeigrün',99.99,JSON.stringify(['#8A9A80','#6A7A60','#AABAA0']));
    a.run(ja,'Trench Camel','Eleganter Trenchcoat in Camel',139.99,JSON.stringify(['#C8A870','#A88850','#E8C890']));
    a.run(ja,'Fleece Grey','Weiche Fleece-Jacke für kühle Tage',74.99,JSON.stringify(['#A0A0AA','#808088','#C0C0C8']));
    a.run(ja,'Rain Jacket Navy','Wasserdichte Regenjacke',119.99,JSON.stringify(['#2A3A5A','#1A2A4A','#3A4A6A']));
    a.run(ja,'Overshirt Rust','Hemd-Jacke in warmem Rostrot',84.99,JSON.stringify(['#C0603A','#A04A28','#D07050']));

    const sc = k.run('Schuhe','schuhe','Dein nächster Schritt.','Sneaker, Chelsea-Boots und mehr.','#F0F0F0').lastInsertRowid;
    a.run(sc,'White Leather Sneaker','Cleaner Leder-Sneaker, zeitloser Look',89.99,JSON.stringify(['#F5F5F0','#E5E5E0']));
    a.run(sc,'Chunky Runner','Voluminöser Runner in Schwarz',99.99,JSON.stringify(['#1C1C1E','#2C2C2E','#3A3A3E']));
    a.run(sc,'Low-Top Canvas','Leichter Canvas-Sneaker',59.99,JSON.stringify(['#F0EEE8','#E0DED8','#D0CECC']));
    a.run(sc,'Chelsea Boot Brown','Klassischer Chelsea-Boot',119.99,JSON.stringify(['#7A5A3A','#5A3A1A','#9A7A5A']));
    a.run(sc,'Platform Loafer','Erhöhter Loafer in Hellbraun',94.99,JSON.stringify(['#C4A070','#A48050','#E4C090']));
    a.run(sc,'Sock Runner','Ultraleichter Sock-Runner',79.99,JSON.stringify(['#9A9AA0','#7A7A80','#BABAC0']));
    a.run(sc,'Desert Boot Sand','Klassischer Desert-Boot',84.99,JSON.stringify(['#D4C4A0','#C4B490','#E4D4B0']));

    const ca = k.run('Caps & Hüte','caps','Kopfbedeckungen. Neu definiert.','Von Snapback bis Bucket-Hat – für jeden Look.','#E8F0F5').lastInsertRowid;
    a.run(ca,'Snapback Navy','Klassischer Snapback, verstellbar',29.99,JSON.stringify(['#2A3A5A','#1A2A4A','#3A4A6A']));
    a.run(ca,'Dad Hat Beige','Entspannter Dad-Hat',24.99,JSON.stringify(['#D4C4A0','#C4B490','#E4D4B0']));
    a.run(ca,'Bucket Hat Black','Trendiger Bucket-Hat',27.99,JSON.stringify(['#1C1C1E','#2C2C2E']));
    a.run(ca,'Fitted Cap Olive','Strukturierte Fitted Cap',34.99,JSON.stringify(['#7A8A68','#5A6A48','#9AAA88']));
    a.run(ca,'Beanie Charcoal','Weiche Strickmütze',19.99,JSON.stringify(['#4A4A50','#2A2A30','#6A6A70']));
    a.run(ca,'Baseball Cap White','Cleaner Baseball-Cap',24.99,JSON.stringify(['#F5F5F0','#E5E5E0']));
    a.run(ca,'Trucker Cap Rust','Netz-Trucker in Rostrot',29.99,JSON.stringify(['#C0603A','#A04A28','#D07050']));

    const pu = k.run('Pullover','pullover','Wärme, die man spürt.','Weiche Strickpullover und Hoodies für jede Jahreszeit.','#F0EEF5').lastInsertRowid;
    a.run(pu,'Crewneck Grey','Klassischer Crewneck, weich und warm',49.99,JSON.stringify(['#9A9AA0','#7A7A80','#BABAC0']));
    a.run(pu,'Hoodie Black','Oversized Hoodie mit Kängurutasche',59.99,JSON.stringify(['#1C1C1E','#2C2C2E']));
    a.run(pu,'Knit Sweater Cream','Feiner Strickpullover in Creme',69.99,JSON.stringify(['#E8DEC8','#D8CEB8','#F8EED8']));
    a.run(pu,'Quarter Zip Navy','Sportlicher Quarter-Zip',54.99,JSON.stringify(['#2A3A5A','#1A2A4A']));
    a.run(pu,'Cardigan Sage','Offener Cardigan in Salbeigrün',74.99,JSON.stringify(['#8A9A80','#6A7A60','#AABAA0']));
    a.run(pu,'Hoodie Dusty Rose','Weicher Hoodie in Rosa',59.99,JSON.stringify(['#D4948A','#C07870','#E4B0A8']));
    a.run(pu,'Turtleneck Camel','Rollkragenpullover in Camel',79.99,JSON.stringify(['#C8A870','#A88850','#E8C890']));

    console.log('✅ Seed: Kategorien + Artikel eingefügt');
}

function seedAdmin() {
    const vorhanden = db.prepare("SELECT id FROM users WHERE email = 'admin@shop.de'").get();
    if (vorhanden) return;
    const salt = generateSalt();
    const hash = hashPassword('admin123', salt);
    db.prepare('INSERT INTO users (name,email,salt,passwort,rolle,erstellt_am) VALUES (?,?,?,?,?,?)')
        .run('Admin', 'admin@shop.de', salt, hash, 'admin', new Date().toLocaleDateString('de-DE'));
    console.log('✅ Seed: Admin-User erstellt (admin@shop.de / admin123)');
}

module.exports = { seed, seedAdmin };