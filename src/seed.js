const { db, hashPassword, ML_OPTIONEN, KONZENTRATIONEN } = require('./database');

function seed() {
    const anzahl = db.prepare('SELECT COUNT(*) as c FROM kategorien').get();
    if (anzahl.c > 0) return;

    const insK = db.prepare('INSERT INTO kategorien (name,slug,highlight_titel,highlight_text,highlight_farbe) VALUES (?,?,?,?,?)');
    const insA = db.prepare('INSERT INTO artikel (kategorie_id,name,marke,duftfamilie,geschlecht) VALUES (?,?,?,?,?)');
    const insKonz = db.prepare('INSERT INTO artikel_konzentrationen (artikel_id,konzentration,beschreibung,kopfnoten,herznoten,basisnoten,bild_url) VALUES (?,?,?,?,?,?,?)');
    const insV = db.prepare('INSERT INTO artikel_varianten (konzentration_id,ml,preis,bestand) VALUES (?,?,?,?)');

    /**
     * addParfum(katId, data)
     * data: { name, marke, beschreibung, duftfamilie, geschlecht, kopf, herz, basis,
     *         varianten: [{ konz, mls: { '50ml': preis, ... }, bild: 'url',
     *                       beschreibung?, kopf?, herz?, basis? }] }
     * Jede Konzentration kann eigene Beschreibung/Noten/Bild haben.
     * Falls nicht angegeben, werden die Artikel-Werte verwendet.
     */
    function addParfum(katId, d) {
        const aid = insA.run(katId, d.name, d.marke, d.duftfamilie || '', d.geschlecht || 'Unisex').lastInsertRowid;
        for (const v of d.varianten) {
            const kid = insKonz.run(aid, v.konz, v.beschreibung || d.beschreibung || '', v.kopf || d.kopf || '', v.herz || d.herz || '', v.basis || d.basis || '', v.bild || d.bild || null).lastInsertRowid;
            for (const [ml, preis] of Object.entries(v.mls)) {
                insV.run(kid, ml, preis, 10);
            }
        }
        return aid;
    }

    // ═══════════════════════════════════════════════════════════
    // 1. BESTSELLER
    // ═══════════════════════════════════════════════════════════
    const bs = insK.run('Bestseller','bestseller','Die Ikonen der Parfümerie.','Die meistverkauften und beliebtesten Düfte aller Zeiten.','#F5F0E8').lastInsertRowid;

    addParfum(bs, { name:'Sauvage', marke:'Dior', beschreibung:'Frisch, würzig und magnetisch – der Duft der Wildnis.', duftfamilie:'Aromatisch Fougère', geschlecht:'Herren', kopf:'Bergamotte, Pfeffer', herz:'Sichuan-Pfeffer, Lavendel, Pink Pepper, Vetiver, Patchouli, Geranie, Elemi', basis:'Ambroxan, Zedernholz, Labdanum', farbe:'#2A3A5A', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901520195-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':81,'60ml':114,'100ml':144}},{konz:'Eau de Parfum',mls:{'60ml':110,'100ml':157},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901608053-1_live.jpeg?w=600&q=80',kopf:'Bergamotte',herz:'Sichuan-Pfeffer, Lavendel, Sternanis, Muskatnuss',basis:'Ambroxan, Vanille',beschreibung:'Intensiv und sinnlich – die konzentrierte Seite der Wildnis.'},{konz:'Parfum',mls:{'60ml':145,'100ml':190},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901608060-1_live.jpeg?w=600&q=80',kopf:'Bergamotte, Mandarine, Elemi',herz:'Sandelholz',basis:'Weihrauch, Tonkabohne, Vanille',beschreibung:'Orientalisch und reichhaltig – Mondlicht über der Wildnis.'},{konz:'Elixir',mls:{'60ml':184,'100ml':230},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901567572-1_c_live.jpeg?w=600&q=80',kopf:'Muskatnuss, Zimt, Kardamom, Grapefruit',herz:'Lavendel',basis:'Lakritz, Sandelholz, Amber, Patchouli, Vetiver',beschreibung:'Ultra-konzentriert und würzig – die stärkste Sauvage-Interpretation.'}] });

    addParfum(bs, { name:'Bleu de Chanel', marke:'Chanel', beschreibung:'Elegant, holzig und tiefgründig – für den Mann mit Haltung.', duftfamilie:'Holzig Aromatisch', geschlecht:'Herren', kopf:'Grapefruit, Zitrone, Minze, Pink Pepper', herz:'Ingwer, Muskatnuss, Jasmin, Iso E Super', basis:'Weihrauch, Zedernholz, Vetiver, Sandelholz, Patchouli, Labdanum', farbe:'#1A2A4A', bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891074505-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':96,'100ml':135,'150ml':170}},{konz:'Eau de Parfum',mls:{'50ml':108,'100ml':152,'150ml':189},bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891073508-1_c_live.jpg?w=600&q=80',kopf:'Grapefruit, Zitrone, Minze, Bergamotte, Pink Pepper',herz:'Ingwer, Muskatnuss, Jasmin, Melone',basis:'Weihrauch, Amber, Zedernholz, Sandelholz, Patchouli, Labdanum',beschreibung:'Sinnlich und tief – die orientalisch-ambrierte Evolution.'},{konz:'Parfum',mls:{'50ml':120,'100ml':168},bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891071801_c.jpg?w=600&q=80',kopf:'Zitronenzeste, Bergamotte, Minze, Artemisia',herz:'Lavendel, Ananas, Geranie, Grüne Noten',basis:'Sandelholz, Zedernholz, Amberholz, Iso E Super, Tonkabohne',beschreibung:'Die intensivste Interpretation – kraftvoll, holzig und raffiniert.'}] });

    addParfum(bs, { name:'Aventus', marke:'Creed', beschreibung:'Der Duft des Erfolgs – fruchtig, rauchig, königlich.', duftfamilie:'Fruchtig Chypre', geschlecht:'Herren', kopf:'Ananas, Bergamotte, Schwarze Johannisbeere, Apfel', herz:'Birke, Jasmin, Patchouli', basis:'Moschus, Eichenmoos, Ambergris, Vanille', farbe:'#3A4A3A', bild:'https://cdn.flaconi.net/media/catalog/product/3/5/3508440000651_c.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':305,'100ml':440}}] });

    addParfum(bs, { name:'Baccarat Rouge 540', marke:'Maison Francis Kurkdjian', beschreibung:'Sinnlich, ätherisch und unverwechselbar.', duftfamilie:'Amber Blumig', geschlecht:'Unisex', kopf:'Safran, Jasmin', herz:'Amberholz, Zedernholz', basis:'Amber, Moschus, Fir Resin', farbe:'#C8505A', bild:'https://cdn.flaconi.net/media/catalog/product/3/7/3700559608654-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'35ml':195,'70ml':310,'200ml':540}},{konz:'Extrait de Parfum',mls:{'35ml':280,'70ml':430,'200ml':720}}] });

    addParfum(bs, { name:'La Vie Est Belle', marke:'Lancôme', beschreibung:'Das Leben ist schön – ein Iris-Gourmand-Klassiker.', duftfamilie:'Gourmand Blumig', geschlecht:'Damen', kopf:'Schwarze Johannisbeere, Birne', herz:'Iris, Jasmin, Orangenblüte', basis:'Patchouli, Vanille, Praline, Tonkabohne', farbe:'#D4A0B0', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3605532612690-1_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':72,'50ml':99,'75ml':125,'100ml':145}},{konz:'Parfum',mls:{'50ml':130,'100ml':175}}] });

    addParfum(bs, { name:'Coco Mademoiselle', marke:'Chanel', beschreibung:'Modern, feminin und selbstbewusst.', duftfamilie:'Orientalisch Blumig', geschlecht:'Damen', kopf:'Orange, Bergamotte, Grapefruit', herz:'Rose, Jasmin, Litschi', basis:'Patchouli, Vetiver, Vanille, Weißer Moschus', farbe:'#E8C8A0', bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891165203-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':96,'100ml':135},bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891164602_c.jpg?w=600&q=80'},{konz:'Eau de Parfum',mls:{'35ml':87,'50ml':114,'100ml':160,'200ml':228}}] });

    addParfum(bs, { name:'Acqua di Giò', marke:'Giorgio Armani', beschreibung:'Mittelmeer in einem Flakon – frisch und zeitlos.', duftfamilie:'Aquatisch Aromatisch', geschlecht:'Herren', kopf:'Limette, Zitrone, Bergamotte, Jasmin', herz:'Koriander, Rosmarin, Jasmin, Pfirsich', basis:'Zedernholz, Patchouli, Moschus, Amber', farbe:'#7AAAC8', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3360372058878_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':55,'50ml':75,'100ml':100,'200ml':135}},{konz:'Eau de Parfum',mls:{'40ml':80,'75ml':110,'125ml':140},bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273953771.jpg?w=600&q=80'}] });

    addParfum(bs, { name:'Black Opium', marke:'Yves Saint Laurent', beschreibung:'Der süchtig machende Kaffeeduft – dunkel und verführerisch.', duftfamilie:'Gourmand Orientalisch', geschlecht:'Damen', kopf:'Pink Pepper, Birne, Orange', herz:'Kaffee, Jasmin, Bittermandelöl', basis:'Vanille, Patchouli, Zedernholz, Kaschmir', farbe:'#2A1A2A', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3365440787858-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':65,'50ml':92,'90ml':130}},{konz:'Parfum',mls:{'50ml':115,'90ml':160},bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273921725.jpg?w=600&q=80'}] });

    addParfum(bs, { name:'The One For Men', marke:'Dolce & Gabbana', beschreibung:'Ein Herrenparfum, das Möglichkeiten aufzeigt und inspiriert.', duftfamilie:'Orientalisch Würzig', geschlecht:'Herren', kopf:'Basilikum, Tarocco Orange, Bergamotte', herz:'französischer Muskatellersalbei, Orangenblüten, französischer Lavendel', basis:'australisches Sandelholz, Amber, Zedernholz', farbe:'#C8A080', bild:'https://cdn.flaconi.de/media/catalog/product/8/0/8057971180561.jpg?r=1SmKiR&w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':92,'100ml':120}, bild:'https://cdn.flaconi.de/media/catalog/product/8/0/8057971180561.jpg?r=1SmKiR&w=600&q=80'}] });
    // ═══════════════════════════════════════════════════════════
    // 2. SÜSSE DÜFTE
    // ═══════════════════════════════════════════════════════════
    const sd = insK.run('Süße Düfte','suesse-duefte','Süß. Verführerisch. Unvergesslich.','Warme Gourmand-Noten – Vanille, Karamell und süße Versuchung.','#F5E8E0').lastInsertRowid;

    addParfum(sd, { name:'Tobacco Vanille', marke:'Tom Ford', beschreibung:'Opulenter Tabak in einem Mantel aus Vanille und Gewürzen.', duftfamilie:'Orientalisch Würzig', geschlecht:'Unisex', kopf:'Tabak, Gewürze', herz:'Vanille, Tonkabohne, Kakao', basis:'Trockenfrüchte, Holzige Noten', farbe:'#6A4A2A', bild:'https://cdn.flaconi.net/media/catalog/product/8/8/888066080705-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':120,'50ml':185,'100ml':295}}] });

    addParfum(sd, { name:'Hypnotic Poison', marke:'Dior', beschreibung:'Betörend, mysteriös und unwiderstehlich süß.', duftfamilie:'Orientalisch Vanille', geschlecht:'Damen', kopf:'Bittermandelöl, Jacaranda', herz:'Tuberose, Jasmin, Rose, Maiglöckchen', basis:'Vanille, Moschus, Sandelholz', farbe:'#8A2030', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348900378551-1_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':70,'50ml':97,'100ml':131}}] });

    addParfum(sd, { name:'Stronger With You', marke:'Emporio Armani', beschreibung:'Warm, süß und untrennbar – ein moderner Duft der Nähe.', duftfamilie:'Aromatisch Würzig', geschlecht:'Herren', kopf:'Cardamom, Pink Pepper, Veilchenblätter', herz:'Salbei, Zimt', basis:'Vanille, Kastanie, Amber', farbe:'#D08060', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614272225695-1_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':50,'50ml':72,'100ml':99}},{konz:'Eau de Parfum',mls:{'50ml':85,'100ml':115}},{konz:'Parfum',mls:{'50ml':95,'100ml':130}}] });

    addParfum(sd, { name:'Le Male Le Parfum', marke:'Jean Paul Gaultier', beschreibung:'Der klassische Le Male – noch intensiver und sinnlicher.', duftfamilie:'Orientalisch Fougère', geschlecht:'Herren', kopf:'Cardamom, Iris, Lavendel', herz:'Vanille, Lavendel', basis:'Tonkabohne, Sandelholz, Amber', farbe:'#4A6A8A', bild:'https://cdn.flaconi.net/media/catalog/product/8/4/8435415032278-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'75ml':80,'125ml':110,'200ml':140}}] });

    addParfum(sd, { name:'Good Girl', marke:'Carolina Herrera', beschreibung:'Dual und faszinierend – ein Duft wie ein High Heel.', duftfamilie:'Orientalisch Blumig', geschlecht:'Damen', kopf:'Mandel, Kaffee, Bergamotte', herz:'Tuberose, Jasmin, Rose', basis:'Kakao, Tonkabohne, Sandelholz', farbe:'#1A1A3A', bild:'https://cdn.flaconi.de/media/catalog/product/8/4/8411061041673_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':68,'50ml':95,'80ml':125}}] });

    addParfum(sd, { name:'Angel', marke:'Mugler', beschreibung:'Die Ikone der Gourmand-Düfte – Schokolade trifft Sterne.', duftfamilie:'Gourmand Orientalisch', geschlecht:'Damen', kopf:'Bergamotte, Kokosnuss, Mandel', herz:'Honig, Schokolade, Karamell', basis:'Vanille, Patchouli, Tonkabohne', farbe:'#6A5AAA', bild:'https://cdn.flaconi.net/media/catalog/product/3/4/3439600056525-1_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':52,'50ml':72}},{konz:'Eau de Parfum',mls:{'25ml':65,'50ml':92,'100ml':130}}] });

    addParfum(sd, { name:'Born in Roma', marke:'Valentino', beschreibung:'Modern, süß und urban – italienische Eleganz.', duftfamilie:'Holzig Aromatisch', geschlecht:'Herren', kopf:'Salbei, Grüner Tee, Minze', herz:'Jasmin, Lavendel', basis:'Cashmeran, Zedernholz, Vetiver', farbe:'#4A8A4A', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614272761421.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':72,'100ml':100}},{konz:'Eau de Parfum',mls:{'50ml':85,'100ml':115},bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273261357_c.jpg?w=600&q=80'}] });

    addParfum(sd, { name:'Cloud', marke:'Ariana Grande', beschreibung:'Leicht, verspielt und süß – wie auf Wolken.', duftfamilie:'Fruchtig Gourmand', geschlecht:'Damen', kopf:'Lavendel, Birne, Bergamotte', herz:'Kokos, Praline, Vanilleorchidee', basis:'Moschus, Kaschmir, Holz', farbe:'#D0B8E8', bild:'https://cdn.notinoimg.com/detail_main_mq/ariana-grande/812256023296_01-o/cloud___210203.jpg',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':38,'50ml':55,'100ml':75}}] });

    // ═══════════════════════════════════════════════════════════
    // 3. ZITRISCH & FRESH
    // ═══════════════════════════════════════════════════════════
    const zf = insK.run('Zitrisch & Fresh','zitrisch-fresh','Frische. Pur.','Zitrus, Ozon und aquatische Akkorde für sommerliche Leichtigkeit.','#E8F0F5').lastInsertRowid;

    addParfum(zf, { name:'Light Blue', marke:'Dolce & Gabbana', beschreibung:'Sizilianische Sonne – Zitrone, Apfel und Zedernholz.', duftfamilie:'Zitrisch Blumig', geschlecht:'Damen', kopf:'Sizilianische Zitrone, Apfel, Glöckchen', herz:'Jasmin, Bambus, Weiße Rose', basis:'Zedernholz, Amber, Moschus', farbe:'#8AB8D8', bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8057971188178_c.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'25ml':45,'50ml':68,'100ml':95}},{konz:'Eau de Parfum',mls:{'50ml':82,'100ml':118},bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8057971188246.jpg?w=600&q=80'}] });

    addParfum(zf, { name:'CK One', marke:'Calvin Klein', beschreibung:'Der Pionier der Unisex-Düfte – clean und zeitlos.', duftfamilie:'Zitrisch Aromatisch', geschlecht:'Unisex', kopf:'Bergamotte, Papaya, Ananas, Kardamom', herz:'Rose, Jasmin, Veilchen, Muskatnuss', basis:'Zedernholz, Amber, Moschus, Sandelholz', farbe:'#E0E0E0', bild:'https://cdn.flaconi.net/media/catalog/product/0/8/088300107681_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':32,'100ml':48,'200ml':65}}] });

    addParfum(zf, { name:'Neroli Portofino', marke:'Tom Ford', beschreibung:'Die italienische Riviera in einem Flakon – luxuriöse Frische.', duftfamilie:'Zitrisch Aromatisch', geschlecht:'Unisex', kopf:'Bergamotte, Mandarine, Zitrone, Bitterorange', herz:'Neroli, Afrikanische Orangenblüte, Rosmarin', basis:'Amber, Moschus, Angelikawurzel', farbe:'#D4E8C0', bild:'https://cdn.flaconi.net/media/catalog/product/8/8/888066023788-1_live.jpeg',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':145,'50ml':215,'100ml':320}}] });

    addParfum(zf, { name:'Eau Sauvage', marke:'Dior', beschreibung:'Der erste moderne Herrenduft – elegant seit 1966.', duftfamilie:'Zitrisch Chypre', geschlecht:'Herren', kopf:'Zitrone, Bergamotte, Rosmarin', herz:'Jasmin, Koriander, Basilikum', basis:'Vetiver, Eichenmoos, Moschus', farbe:'#B8C8A0', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348900627505-1_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':68,'100ml':95,'200ml':130}},{konz:'Eau de Parfum',mls:{'50ml':88,'100ml':120}}] });

    addParfum(zf, { name:'Bright Crystal', marke:'Versace', beschreibung:'Kristallklar und strahlend – ein blumig-frischer Traum.', duftfamilie:'Blumig Fruchtig', geschlecht:'Damen', kopf:'Granatapfel, Yuzu, Lotusblüte', herz:'Magnolie, Pfingstrose, Amber', basis:'Moschus, Mahagoni, Pflanzenambra', farbe:'#F0C0D0', bild:'https://cdn.flaconi.de/media/catalog/product/v/e/versace-bright-crystal-eau-de-toilette-30-ml-8011003993802.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':42,'50ml':62,'90ml':88}},{konz:'Eau de Parfum',mls:{'50ml':75,'90ml':105}}] });

    addParfum(zf, { name:"L'Eau d'Issey", marke:'Issey Miyake', beschreibung:'Wasser als Inspiration – klar, floral und ozeanisch.', duftfamilie:'Aquatisch Blumig', geschlecht:'Damen', kopf:'Lotus, Melone, Rose, Zyklame', herz:'Maiglöckchen, Nelke, Pfingstrose', basis:'Tuberose, Zedernholz, Moschus, Amber', farbe:'#C0D8E8', bild:'https://cdn.flaconi.net/media/catalog/product/3/4/3423478400252_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'25ml':40,'50ml':60,'100ml':82}},{konz:'Eau de Parfum',mls:{'50ml':75,'75ml':95}}] });

    addParfum(zf, { name:'Bergamote 22', marke:'Le Labo', beschreibung:'Handwerkliche Bergamotte – raffiniert und unverstellt.', duftfamilie:'Zitrisch Aromatisch', geschlecht:'Unisex', kopf:'Bergamotte, Grapefruit, Petitgrain', herz:'Amber, Vetiver', basis:'Zedernholz, Moschus', farbe:'#E8E0B8', bild:'https://media.parfumo.com/perfumes/cb/cbdc98-bergamote-22-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':172,'100ml':280}}] });

    addParfum(zf, { name:'Happy', marke:'Clinique', beschreibung:'Gute Laune zum Aufsprühen – frisch und sonnig.', duftfamilie:'Zitrisch Blumig', geschlecht:'Damen', kopf:'Indische Mandarine, Blutorange, Grapefruit', herz:'Orchidee, Freesie, Maiglöckchen', basis:'Amber, Magnolienholz', farbe:'#F8D870', bild:'https://cdn.flaconi.de/media/catalog/product/c/l/clinique-happy-eau-de-parfum-30-ml-020714997298.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':35,'50ml':50,'100ml':68}}] });

    // ═══════════════════════════════════════════════════════════
    // 4. ORIENTALISCH
    // ═══════════════════════════════════════════════════════════
    const or = insK.run('Orientalisch','orientalisch','Mystik des Orients.','Oud, Amber, Weihrauch und Gewürze – tiefe, opulente Kompositionen.','#E8DCD0').lastInsertRowid;

    addParfum(or, { name:'Ombré Nomade', marke:'Louis Vuitton', beschreibung:'Oud in seiner edelsten Form – dunkel und fesselnd.', duftfamilie:'Oud Holzig', geschlecht:'Unisex', kopf:'Oud, Rosa Pfeffer', herz:'Weihrauch, Damascener Rose', basis:'Benzoe, Amber, Himbeere', farbe:'#5A3A2A', bild:'https://media.parfumo.com/perfumes/62/626e5e-ombre-nomade-louis-vuitton_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Parfum',mls:{'100ml':380,'200ml':550}}] });

    addParfum(or, { name:'Oud Wood', marke:'Tom Ford', beschreibung:'Oud meets Sandelholz – elegant und betörend.', duftfamilie:'Oud Holzig', geschlecht:'Unisex', kopf:'Oud, Brasilianisches Rosenholz', herz:'Kardamom, Sandelholz, Szechuan-Pfeffer', basis:'Tonkabohne, Vetiver, Amber', farbe:'#7A5A3A', bild:'https://cdn.flaconi.net/media/catalog/product/8/8/888066024099-1_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':120,'50ml':185,'100ml':295}}] });

    addParfum(or, { name:'Alexandria II', marke:'Xerjoff', beschreibung:'Königlich, süß und opulent – inspiriert von Alexandria.', duftfamilie:'Amber Orientalisch', geschlecht:'Unisex', kopf:'Pfirsich, Pflaume, Apfel', herz:'Oud, Rose, Jasmin', basis:'Amber, Vanille, Sandelholz, Moschus', farbe:'#D4A060', bild:'https://cdn.flaconi.de/media/catalog/product/x/e/xerjoff-oud-stars-alexandria-ii-eau-de-parfum-100-ml-8033488154967.jpg',
        varianten:[{konz:'Parfum',mls:{'50ml':240,'100ml':370}}] });

    addParfum(or, { name:'Grand Soir', marke:'Maison Francis Kurkdjian', beschreibung:'Ein goldener Abend in einem Flakon – warm und einhüllend.', duftfamilie:'Amber Orientalisch', geschlecht:'Unisex', kopf:'Styrax, Labdanum', herz:'Amber, Benzoe', basis:'Vanille, Tonkabohne, Weihrauch', farbe:'#C8A040', bild:'https://cdn.flaconi.net/media/catalog/product/3/7/3700559615973-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'35ml':155,'70ml':245,'200ml':445}}] });

    addParfum(or, { name:'Ambre Nuit', marke:'Dior', beschreibung:'Damascener Rose trifft Amber – der Orient à la française.', duftfamilie:'Amber Blumig', geschlecht:'Unisex', kopf:'Bergamotte, Grapefruit', herz:'Damascener Rose, Guaiac-Holz', basis:'Amber, Moschus', farbe:'#8A3040', bild:'https://cdn.notinoimg.com/detail_main_mq/dior/chdamnu_aedp10_01/la-collection-privee-christian-dior-ambre-nuit___140904.jpg',
        varianten:[{konz:'Eau de Parfum',mls:{'40ml':140,'125ml':260,'250ml':380}}] });

    addParfum(or, { name:'Interlude Man', marke:'Amouage', beschreibung:'Rauch, Weihrauch und pure Dramatik – ein Meisterwerk.', duftfamilie:'Orientalisch Würzig', geschlecht:'Herren', kopf:'Oregano, Opoponax, Pimento', herz:'Weihrauch, Myrrhe, Labdanum', basis:'Sandelholz, Oud, Amber, Agarholz', farbe:'#4A3A2A', bild:'https://cdn.flaconi.net/media/catalog/product/7/0/701666410058_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':195,'100ml':305}}] });

    addParfum(or, { name:'Black Afgano', marke:'Nasomatto', beschreibung:'Dunkel, harzig und hypnotisch – nichts für schwache Nerven.', duftfamilie:'Oud Harzig', geschlecht:'Unisex', kopf:'Kaffee, Tabak', herz:'Cannabis-Akkord, Oud, Weihrauch', basis:'Holzige Noten, Harze', farbe:'#1A1A1A', bild:'https://media.parfumo.com/perfumes/54/54f7d0-black-afgano-extrait-de-parfum-nasomatto_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Parfum',mls:{'30ml':145}}] });

    addParfum(or, { name:'Oud Satin Mood', marke:'Maison Francis Kurkdjian', beschreibung:'Opulenter Oud trifft samtene Rose – orientalischer Luxus.', duftfamilie:'Oud Orientalisch', geschlecht:'Unisex', kopf:'Veilchen, Bulgarische Rose', herz:'Türkisches Rosenöl, Benzoe', basis:'Oud, Moschus, Vanille', farbe:'#8A4050', bild:'https://cdn.flaconi.net/media/catalog/product/3/7/3700559611418-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'35ml':165,'70ml':265}},{konz:'Extrait de Parfum',mls:{'35ml':215,'70ml':350}}] });

    // ═══════════════════════════════════════════════════════════
    // 5. HOLZIG & MASKULIN
    // ═══════════════════════════════════════════════════════════
    const hm = insK.run('Holzig & Maskulin','holzig-maskulin','Holz. Leder. Charakter.','Zedernholz, Vetiver und Sandelholz – maskuline Eleganz.','#E0D8CC').lastInsertRowid;

    addParfum(hm, { name:'Layton', marke:'Parfums de Marly', beschreibung:'Apfel, Mandel und Vanille – kühne maskuline Wärme.', duftfamilie:'Holzig Würzig', geschlecht:'Herren', kopf:'Apfel, Mandel, Bergamotte', herz:'Jasmin, Veilchen, Lavendel', basis:'Vanille, Sandelholz, Guaiac, Cashmeran', farbe:'#5A4A6A', bild:'https://cdn.flaconi.net/media/catalog/product/3/7/3700578502254_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'75ml':175,'125ml':245}}] });

    addParfum(hm, { name:'Dylan Blue', marke:'Versace', beschreibung:'Maskulin, aquatisch und selbstbewusst.', duftfamilie:'Aromatisch Fougère', geschlecht:'Herren', kopf:'Bergamotte, Grapefruit, Feigenblatt', herz:'Violett, Papyrus, Patchouli, Ambroxan', basis:'Moschus, Tonkabohne, Safran, Weihrauch', farbe:'#2A4A7A', bild:'https://cdn.flaconi.de/media/catalog/product/v/e/versace-dylan-blue-eau-de-toilette-30-ml-8011003825721.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':48,'50ml':65,'100ml':88,'200ml':120}},{konz:'Eau de Parfum',mls:{'50ml':78,'100ml':105}}] });

    addParfum(hm, { name:"Terre d'Hermès", marke:'Hermès', beschreibung:'Erde und Himmel – mineralisch, holzig, einzigartig.', duftfamilie:'Holzig Würzig', geschlecht:'Herren', kopf:'Grapefruit, Orange', herz:'Pfeffer, Geranium, Patchouli', basis:'Vetiver, Benzoe, Zedernholz', farbe:'#C8A070', bild:'https://cdn.flaconi.net/media/catalog/product/h/e/hermes-terre-d-hermes---eau-de-toilette-50-ml-3346130009610.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':72,'100ml':105,'200ml':145}},{konz:'Eau de Parfum',mls:{'50ml':88,'75ml':110}},{konz:'Parfum',mls:{'75ml':125,'200ml':210},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3346130013518_c.jpg?w=600&q=80',herz:'Feuerstein',basis:'Holzige Noten, Eichenmoos, Benzoe',beschreibung:'Mineralisch und erdig – das Parfum enthüllt den Feuerstein im Kern.'}] });

    addParfum(hm, { name:'Dior Homme Intense', marke:'Dior', beschreibung:'Iris-Eleganz für den modernen Gentleman.', duftfamilie:'Holzig Blumig', geschlecht:'Herren', kopf:'Lavendel, Iris', herz:'Iris, Ambrette, Zedernholz', basis:'Vetiver, Leder, Virginia-Zedernholz', farbe:'#4A4A5A', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348900838178_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':110,'100ml':155}}] });

    addParfum(hm, { name:'Boss Bottled', marke:'Hugo Boss', beschreibung:'Der Business-Klassiker – Apfel, Zimt und Sandelholz.', duftfamilie:'Holzig Würzig', geschlecht:'Herren', kopf:'Apfel, Zitrone, Pflaume', herz:'Geranie, Zimt, Nelke', basis:'Sandelholz, Zedernholz, Vetiver, Vanille', farbe:'#B8A070', bild:'https://cdn.flaconi.net/media/catalog/product/7/3/737052351100_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':55,'100ml':78,'200ml':105}},{konz:'Eau de Parfum',mls:{'50ml':68,'100ml':95},bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614229828559_c.jpg?w=600&q=80'},{konz:'Parfum',mls:{'50ml':80,'100ml':110},kopf:'Weihrauch, Mandarine',herz:'Feigenbaum, Schwertlilie',basis:'Zedernholz, Leder',beschreibung:'Düster-elegant – Weihrauch und Leder vereint in maskuliner Tiefe.'}] });

    addParfum(hm, { name:'Explorer', marke:'Montblanc', beschreibung:'Abenteuerlich und erdig – für den urbanen Entdecker.', duftfamilie:'Aromatisch Holzig', geschlecht:'Herren', kopf:'Bergamotte, Pink Pepper, Clary Sage', herz:'Leder, Vetiver', basis:'Kaschmirholz, Ambrofix, Patchouli', farbe:'#5A6A4A', bild:'https://cdn.flaconi.net/media/catalog/product/m/o/montblanc-explorer-eau-de-parfum-30-ml-3386460101059.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':42,'60ml':62,'100ml':82}}] });

    addParfum(hm, { name:'Encre Noire', marke:'Lalique', beschreibung:'Düster und erdig – ein Vetiver-Meisterwerk zum kleinen Preis.', duftfamilie:'Holzig Aromatisch', geschlecht:'Herren', kopf:'Zypressen', herz:'Vetiver', basis:'Kaschmir, Moschus', farbe:'#3A3A3A', bild:'https://cdn.flaconi.net/media/catalog/product/l/a/lalique-encre-noire-eau-de-toilette-50-ml-3454960022515.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':35,'100ml':48}}] });

    addParfum(hm, { name:'Gentleman', marke:'Givenchy', beschreibung:'Klassisch und raffiniert – maskulin mit modernem Twist.', duftfamilie:'Holzig Blumig', geschlecht:'Herren', kopf:'Iris, Lavendel', herz:'Iris, Orris', basis:'Patschuli, Zedernholz', farbe:'#2A2A3A', bild:'https://cdn.flaconi.de/media/catalog/product/g/i/givenchy-gentleman-givenchy-eau-de-parfum-50-ml-3274872424982.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':60,'100ml':85}},{konz:'Eau de Parfum',mls:{'50ml':72,'100ml':100}}] });

    addParfum(hm, { name:'Hero', marke:'Burberry', beschreibung:'Stärke und Subtilität vereint – ein moderner Duft voller Gegensätze.', duftfamilie:'Holzig Aromatisch', geschlecht:'Herren', kopf:'Bergamotte, Schwarzer Pfeffer, Wacholder', herz:'Zedernholz-Trio (Virginia, Atlas, Himalaya)', basis:'Schwarzer Pfeffer, Benzoe, Kakao', farbe:'#F3EDE8', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614228838016_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':72,'100ml':100,'150ml':130}},{konz:'Eau de Parfum',mls:{'50ml':85,'100ml':120,'150ml':155}}] });

    // ═══════════════════════════════════════════════════════════
    // 6. BLUMIG & FEMININ
    // ═══════════════════════════════════════════════════════════
    const bf = insK.run('Blumig & Feminin','blumig-feminin','Blütenträume.','Rose, Jasmin, Iris und Maiglöckchen – floraler Luxus.','#F5E0E8').lastInsertRowid;

    addParfum(bf, { name:'Mon Guerlain', marke:'Guerlain', beschreibung:'Lavendel, Vanille und Jasmin – feminin und selbstbestimmt.', duftfamilie:'Orientalisch Blumig', geschlecht:'Damen', kopf:'Bergamotte, Lavendel', herz:'Jasmin, Iris', basis:'Vanille, Sandelholz, Coumarin', farbe:'#E8B8C0', bild:'https://cdn.flaconi.de/media/catalog/product/g/u/guerlain-mon-guerlain-eau-de-parfum-30-ml-3346470131385.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':55,'50ml':78,'100ml':108}},{konz:'Eau de Parfum',mls:{'30ml':68,'50ml':95,'100ml':130}}] });

    addParfum(bf, { name:'Miss Dior', marke:'Dior', beschreibung:'Frisch, blumig und mutig – der Duft der Liebe.', duftfamilie:'Blumig Chypre', geschlecht:'Damen', kopf:'Blutorange, Mandarine', herz:'Rose, Pfingstrose, Maiglöckchen, Iris', basis:'Patchouli, Moschus, Rosenholz', farbe:'#E0A8B0', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901580069_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':80,'100ml':115}},{konz:'Eau de Parfum',mls:{'30ml':72,'50ml':99,'100ml':140}}] });

    addParfum(bf, { name:'Chance Eau Tendre', marke:'Chanel', beschreibung:'Zart, rund und fruchtig-blumig – wie ein sanfter Frühling.', duftfamilie:'Blumig Fruchtig', geschlecht:'Damen', kopf:'Quitte, Grapefruit', herz:'Jasmin, Hyazinthe, Rose', basis:'Weißer Moschus, Iris, Amber, Virginia-Zedernholz', farbe:'#F0C8D0', bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891262605-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'35ml':68,'50ml':88,'100ml':125,'150ml':165}},{konz:'Eau de Parfum',mls:{'35ml':78,'50ml':100,'100ml':145},bild:'https://cdn.flaconi.net/media/catalog/product/3/1/3145891263107_c.jpg?w=600&q=80'}] });

    addParfum(bf, { name:'Flowerbomb', marke:'Viktor & Rolf', beschreibung:'Eine Explosion von Blumen – opulent und süß.', duftfamilie:'Blumig Orientalisch', geschlecht:'Damen', kopf:'Bergamotte, Grüner Tee, Freesie', herz:'Rose, Jasmin, Orchidee, Kamelie', basis:'Patchouli, Moschus, Cashmeran', farbe:'#C890A0', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3360374000004.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':58,'50ml':82,'100ml':115}},{konz:'Eau de Parfum',mls:{'30ml':68,'50ml':95,'100ml':135}}] });

    addParfum(bf, { name:'Sì', marke:'Giorgio Armani', beschreibung:'Chypre-Eleganz – Schwarze Johannisbeere und Moschus.', duftfamilie:'Chypre Blumig', geschlecht:'Damen', kopf:'Schwarze Johannisbeere, Mandarine', herz:'Rose, Mai-Rose, Freesie', basis:'Vanille, Patchouli, Amber, Moschus', farbe:'#3A2A3A', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3605521816511-1.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':62,'50ml':88,'100ml':125}},{konz:'Parfum',mls:{'40ml':95,'100ml':155}}] });

    addParfum(bf, { name:"J'adore", marke:'Dior', beschreibung:'Ein Blumenstrauß der edelsten Art – zeitloser Luxus.', duftfamilie:'Blumig Blumig', geschlecht:'Damen', kopf:'Magnolie, Melone, Pfirsich, Birne, Bergamotte', herz:'Rose, Jasmin, Veilchen, Maiglöckchen', basis:'Amber, Moschus, Brombeere, Vanille', farbe:'#E8C870', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3348901738200-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':82,'100ml':118}},{konz:'Eau de Parfum',mls:{'30ml':72,'50ml':100,'100ml':140,'150ml':185}}] });

    addParfum(bf, { name:'Chloé Eau de Parfum', marke:'Chloé', beschreibung:'Pudrig, rosenblätter-weich und dezent – eine femininite Rose.', duftfamilie:'Blumig Pudrig', geschlecht:'Damen', kopf:'Pfingstrose, Litschi, Freesie', herz:'Rose, Maiglöckchen, Magnolie', basis:'Amber, Zedernholz, Moschus', farbe:'#F0D8C8', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614229147261_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':55,'50ml':78,'75ml':100}}] });

    addParfum(bf, { name:'Daisy', marke:'Marc Jacobs', beschreibung:'Frisch, jung und verspielt – wie ein Gänseblümchenfeld.', duftfamilie:'Blumig Fruchtig', geschlecht:'Damen', kopf:'Erdbeere, Veilchenblätter, Blutorange', herz:'Gardenie, Jasmin, Veilchen', basis:'Moschus, Vanille, Weißes Holz', farbe:'#F8E8B0', bild:'https://cdn.flaconi.net/media/catalog/product/0/3/031655513034_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':45,'50ml':65,'100ml':88}}] });

    addParfum(bf, { name:'Paradoxe Le Parfum', marke:'Prada', beschreibung:'Intensiv und süchtig machend – sinnliche Blüten auf cremigem Sandelholz.', duftfamilie:'Amber Blumig', geschlecht:'Damen', kopf:'Neroliöl, Orangenblüten-Absolut', herz:'Gesalzener Pistazienakkord', basis:'Cremiger Sandelholzakkord, Amber', farbe:'#F8EDF2', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273760713-1_c_live.jpg',
        varianten:[{konz:'Parfum',mls:{'30ml':80,'50ml':115,'90ml':155}}] });

    // ═══════════════════════════════════════════════════════════
    // 7. AQUATISCH
    // ═══════════════════════════════════════════════════════════
    const aq = insK.run('Aquatisch','aquatisch','Ozean. Brise. Freiheit.','Marine Akkorde und salzige Noten – wie Wind am Meer.','#D8E8F5').lastInsertRowid;

    addParfum(aq, { name:'Acqua di Giò Profondo', marke:'Giorgio Armani', beschreibung:'Tief in den Ozean eintauchen – aquatisch und aromatisch.', duftfamilie:'Aquatisch Aromatisch', geschlecht:'Herren', kopf:'Bergamotte, Grüne Mandarine, Aquatische Noten', herz:'Rosmarin, Lavendel, Zypresse', basis:'Moschus, Patchouli, Amber, Mineralische Noten', farbe:'#3A6A8A', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273953771.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'40ml':72,'75ml':100,'125ml':130}}] });

    addParfum(aq, { name:'Cool Water', marke:'Davidoff', beschreibung:'Der Klassiker unter den Aqua-Düften seit 1988.', duftfamilie:'Aquatisch Aromatisch', geschlecht:'Herren', kopf:'Lavendel, Koriander, Minze, Rosmarin', herz:'Jasmin, Geranium, Sandelholz', basis:'Zedernholz, Tabak, Moschus, Amber', farbe:'#4080A0', bild:'https://cdn.flaconi.net/media/catalog/product/3/4/3414202000572_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'40ml':30,'75ml':45,'125ml':58,'200ml':72}}] });

    addParfum(aq, { name:'Eros', marke:'Versace', beschreibung:'Griechische Mythologie – Minze, Apfel und Tonkabohne.', duftfamilie:'Aromatisch Fougère', geschlecht:'Herren', kopf:'Minze, Grüner Apfel, Zitrone', herz:'Tonkabohne, Ambroxan, Geranium', basis:'Vanille, Vetiver, Eichenmoos, Virginia-Zedernholz', farbe:'#40B0D0', bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8011003809196_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':48,'50ml':68,'100ml':92,'200ml':125}},{konz:'Eau de Parfum',mls:{'50ml':80,'100ml':110,'200ml':148},bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8011003845354-1_c_live.jpg?w=600&q=80',kopf:'Minze, Kandierter Apfel, Zitrone, Mandarine',herz:'Ambroxan, Geranium, Muskatellersalbei',basis:'Vanille, Zedernholz, Sandelholz, Bitterorange, Patchouli, Leder',beschreibung:'Warm und verwurzelt – die orientalisch-holzige Facette des Eros.'},{konz:'Parfum',mls:{'100ml':125,'200ml':168},kopf:'Minze, Zitrone, Schwarzer Pfeffer, Elemi, Litsea Cubeba',herz:'Grüner Apfel, Geranium, Lavendel, Salbei',basis:'Tonkabohne, Amber, Vanille, Patchouli, Benzoe',beschreibung:'Würzig und geheimnisvoll – die intensivste Interpretation des griechischen Gottes.'}] });

    addParfum(aq, { name:'Chrome', marke:'Azzaro', beschreibung:'Frisch und clean – mediterrane Leichtigkeit.', duftfamilie:'Zitrisch Aquatisch', geschlecht:'Herren', kopf:'Rosmarin, Neroli, Zitrone', herz:'Cyclamen, Jasmin, Wisteria', basis:'Moschus, Sandelholz, Tonkabohne, Zedernholz', farbe:'#A0C0D0', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3351500020416-1_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':35,'50ml':48,'100ml':65,'200ml':88}}] });

    addParfum(aq, { name:'Invictus', marke:'Paco Rabanne', beschreibung:'Sportlich, frisch und triumphierend.', duftfamilie:'Aquatisch Holzig', geschlecht:'Herren', kopf:'Grapefruit, Marine Noten', herz:'Jasmin, Lorbeerblatt', basis:'Gaiac-Holz, Patchouli, Amber, Moschus', farbe:'#B0C0D8', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3349668515738-1_c_live.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':62,'100ml':85,'150ml':108,'200ml':125}},{konz:'Eau de Parfum',mls:{'50ml':75,'100ml':100},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3349668614585_c.jpg?w=600&q=80'}] });

    addParfum(aq, { name:'Nautica Voyage', marke:'Nautica', beschreibung:'Frisch, grün und zugänglich – ein aquatischer Alltagsduft.', duftfamilie:'Aquatisch Grün', geschlecht:'Herren', kopf:'Grüne Blätter, Apfel', herz:'Mimose, Lotus, Salbei', basis:'Zedernholz, Moschus, Amber', farbe:'#68A8B8', bild:'https://media.parfumo.com/perfumes/13/1330e7-voyage-eau-de-toilette-nautica_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':18,'100ml':25}}] });

    addParfum(aq, { name:"L'Homme L'Eau", marke:'Yves Saint Laurent', beschreibung:'Ingwer, Neroli und Ozean – frisch und elegant.', duftfamilie:'Aquatisch Würzig', geschlecht:'Herren', kopf:'Bergamotte, Ingwer, Aquatische Noten', herz:'Basilikum, Geranium, Fenchel', basis:'Vetiver, Tonkabohne, Zedernholz', farbe:'#5A8AAA', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3365440316546.jpeg',
        varianten:[{konz:'Eau de Toilette',mls:{'40ml':52,'60ml':72,'100ml':95}}] });

    // ═══════════════════════════════════════════════════════════
    // 8. WÜRZIG & WARM
    // ═══════════════════════════════════════════════════════════
    const ww = insK.run('Würzig & Warm','wuerzig-warm','Gewürze. Wärme. Intensität.','Zimt, Pfeffer und Kardamom – für kühle Abende gemacht.','#E8D8CC').lastInsertRowid;

    addParfum(ww, { name:'Spicebomb', marke:'Viktor & Rolf', beschreibung:'Eine Geschmacksexplosion – Chili, Tabak und Leder.', duftfamilie:'Orientalisch Würzig', geschlecht:'Herren', kopf:'Grapefruit, Bergamotte, Pink Pepper, Chili', herz:'Paprika, Safran, Zimt', basis:'Tabak, Vetiver, Leder', farbe:'#8A3020', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3605521515629.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':68,'90ml':95}},{konz:'Eau de Parfum',mls:{'50ml':82,'90ml':115}}] });

    addParfum(ww, { name:'Naxos', marke:'Xerjoff', beschreibung:'Tabak, Honig und Lavendel – sizilianische Noblesse.', duftfamilie:'Aromatisch Fougère', geschlecht:'Unisex', kopf:'Lavendel, Bergamotte, Zitrone', herz:'Honig, Cashmeran, Zimt', basis:'Tabak, Tonkabohne, Vanille', farbe:'#A08050', bild:'https://cdn.flaconi.net/media/catalog/product/x/e/xerjoff-xj1861-naxos-eau-de-parfum-100-ml-8033488155070.jpg',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':190,'100ml':290}}] });

    addParfum(ww, { name:'The One', marke:'Dolce & Gabbana', beschreibung:'Lässig-elegant – Ingwer, Tabak und Amber.', duftfamilie:'Orientalisch Würzig', geschlecht:'Herren', kopf:'Grapefruit, Koriander, Basilikum', herz:'Ingwer, Kardamom, Orangenblüte', basis:'Tabak, Amber, Zedernholz, Labdanum', farbe:'#A08040', bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8057971180479-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':48,'50ml':68,'100ml':92,'150ml':118}},{konz:'Eau de Parfum',mls:{'50ml':82,'100ml':110,'150ml':140},bild:'https://cdn.flaconi.net/media/catalog/product/8/0/8057971180486_c.jpg?w=600&q=80'}] });

    addParfum(ww, { name:'By the Fireplace', marke:'Maison Margiela', beschreibung:'Lagerfeuer-Nostalgie – Rauch, Kastanie und Vanille.', duftfamilie:'Holzig Würzig', geschlecht:'Unisex', kopf:'Pink Pepper, Orangenblüte, Nelke', herz:'Roasted Chestnut, Guaiac', basis:'Vanille, Peru-Balsam, Kaschmir', farbe:'#B87040', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273185875.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':52,'100ml':110}}] });

    addParfum(ww, { name:'Wanted by Night', marke:'Azzaro', beschreibung:'Dunkel, würzig und verführerisch – der Nachtjäger.', duftfamilie:'Orientalisch Würzig', geschlecht:'Herren', kopf:'Zimt, Mandarine', herz:'Tabak, Iris, Cumin', basis:'Zedernholz, Zypresse, Vanille, Tonkabohne', farbe:'#4A2A3A', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3351500009848_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':55,'100ml':78,'150ml':98}}] });

    addParfum(ww, { name:'1 Million', marke:'Paco Rabanne', beschreibung:'Goldenes Spektakel – Zimt, Leder und Amber.', duftfamilie:'Würzig Leder', geschlecht:'Herren', kopf:'Grapefruit, Blutorange, Minze', herz:'Rose, Zimt, Gewürze', basis:'Leder, Amber, Holzige Noten', farbe:'#D8A840', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3349668612598-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':62,'100ml':85,'200ml':115}},{konz:'Parfum',mls:{'100ml':120,'200ml':160},bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3349668579839_c.jpg?w=600&q=80',kopf:'Tuberose, Salz, Solarnoten',herz:'Monoiöl, Ambergris',basis:'Leder, Cashmeran, Labdanum, Pinie',beschreibung:'Sonnendurchflutetes Leder mit salzigen Akzenten – am Rand der Extreme.'}] });

    addParfum(ww, { name:'Uomo', marke:'Valentino', beschreibung:'Italienische Handwerkskunst – Leder und Iris mit Biss.', duftfamilie:'Orientalisch Fougère', geschlecht:'Herren', kopf:'Bergamotte, Myrte', herz:'Iris, Lavendel', basis:'Leder, Guaiac, Zedernholz', farbe:'#6A5A4A', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614272732230_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'50ml':58,'100ml':82}},{konz:'Eau de Parfum',mls:{'50ml':72,'100ml':100}}] });

    // ═══════════════════════════════════════════════════════════
    // 9. GOURMAND
    // ═══════════════════════════════════════════════════════════
    const go = insK.run('Gourmand','gourmand','Zum Anbeißen.','Kaffee, Schokolade, Karamell und Vanille – verführerisch lecker.','#F0E0D0').lastInsertRowid;

    addParfum(go, { name:'Lost Cherry', marke:'Tom Ford', beschreibung:'Saftige Kirsche trifft dunkle Mandel – sündhaft gut.', duftfamilie:'Gourmand Fruchtig', geschlecht:'Unisex', kopf:'Schwarze Kirsche, Bittermandel', herz:'Kirschlikör, Türkische Rose', basis:'Peru-Balsam, Sandelholz, Vetiver, Zedernholz', farbe:'#8A2040', bild:'https://cdn.flaconi.net/media/catalog/product/8/8/888066107914-1_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':150,'50ml':225,'100ml':365}}] });

    addParfum(go, { name:'Bitter Peach', marke:'Tom Ford', beschreibung:'Reife Pfirsiche in Rum und Vanille – opulenter Gourmand.', duftfamilie:'Gourmand Fruchtig', geschlecht:'Unisex', kopf:'Pfirsich, Blutorange, Cardamom', herz:'Davana, Rum, Cognac', basis:'Vanille, Sandelholz, Patchouli, Kaschmir', farbe:'#D07050', bild:'https://media.parfumo.com/perfumes/e3/e3f5b6-bitter-peach-eau-de-parfum-tom-ford_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':150,'50ml':225,'100ml':365}}] });

    addParfum(go, { name:'Jazz Club', marke:'Maison Margiela', beschreibung:'Eine rauchige Bar in den 1950ern – Rum, Tabak und Leder.', duftfamilie:'Orientalisch Fougère', geschlecht:'Herren', kopf:'Pink Pepper, Neroli, Zitrone', herz:'Rum Absolue, Tabak, Clary Sage', basis:'Tonkabohne, Vetiver, Vanille, Styrax', farbe:'#7A5040', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3614273185868.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':52,'100ml':110}}] });

    addParfum(go, { name:'Scandal', marke:'Jean Paul Gaultier', beschreibung:'Provokant, süß und absolut verführerisch.', duftfamilie:'Gourmand Orientalisch', geschlecht:'Damen', kopf:'Blutorange, Honig, Mandarine', herz:'Gardenie, Jasmin', basis:'Karamell, Patchouli, Beeswax, Lakritz', farbe:'#E8A870', bild:'https://cdn.flaconi.net/media/catalog/product/8/4/8435415059084-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':58,'50ml':80,'80ml':105}}] });

    addParfum(go, { name:'Bonbon', marke:'Viktor & Rolf', beschreibung:'Mandarine, Pfirsich und Karamell – ein süßer Traum.', duftfamilie:'Gourmand Blumig', geschlecht:'Damen', kopf:'Mandarine, Pfirsich, Orange', herz:'Karamell, Orange, Jasmin', basis:'Sandelholz, Zedernholz, Guaiac', farbe:'#E8A0B0', bild:'https://cdn.flaconi.net/media/catalog/product/3/6/3605521880147.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':55,'50ml':78,'90ml':108}}] });

    addParfum(go, { name:'Love, Don\'t Be Shy', marke:'Kilian', beschreibung:'Marshmallow und Neroli – romantisch und süchtig machend.', duftfamilie:'Gourmand Blumig', geschlecht:'Damen', kopf:'Bergamotte, Neroli, Pink Pepper', herz:'Orange Blossom, Iris, Rose', basis:'Marshmallow, Zucker, Vanille, Moschus', farbe:'#F0C0C0', bild:'https://cdn.flaconi.net/media/catalog/product/3/7/3700550218289-1_c_live.jpeg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':235}}] });

    addParfum(go, { name:'Olympéa', marke:'Paco Rabanne', beschreibung:'Salzig-süß – Vanille trifft salzige Noten.', duftfamilie:'Gourmand Orientalisch', geschlecht:'Damen', kopf:'Grüne Mandarine, Aquatische Noten', herz:'Jasmin, Salzige Vanille', basis:'Kaschmir, Amber, Sandelholz', farbe:'#D0D0E8', bild:'https://cdn.flaconi.net/media/catalog/product/3/3/3349668572083.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'30ml':52,'50ml':72,'80ml':95}}] });

    // ═══════════════════════════════════════════════════════════
    // 10. NICHE & EXKLUSIV
    // ═══════════════════════════════════════════════════════════
    const ne = insK.run('Niche & Exklusiv','niche-exklusiv','Exklusivität. Handwerkskunst.','Nischenparfüms der feinsten Häuser – für Kenner und Liebhaber.','#E8E0F0').lastInsertRowid;

    addParfum(ne, { name:'Santal 33', marke:'Le Labo', beschreibung:'Sandelholz, Leder und Karotte – ikonisch und unverwechselbar.', duftfamilie:'Holzig Aromatisch', geschlecht:'Unisex', kopf:'Kardamom, Iris, Veilchen', herz:'Ambrox, Iso E Super', basis:'Sandelholz, Zedernholz, Leder, Moschus', farbe:'#C8A878', bild:'https://media.parfumo.com/perfumes/81/818cc5-santal-33-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':192,'100ml':310}}] });

    addParfum(ne, { name:'Another 13', marke:'Le Labo', beschreibung:'Molekular, modern und einzigartig – Ambroxan pur.', duftfamilie:'Holzig Moschus', geschlecht:'Unisex', kopf:'Ambroxan, Moschus', herz:'Jasmin, Birne', basis:'Ambergris, Moschusblüte', farbe:'#E0D8D0', bild:'https://media.parfumo.com/perfumes/3c/3cd55f-another-13-eau-de-parfum-le-labo_1200.jpg?width=720&aspect_ratio=1:1',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':192,'100ml':310}}] });

    addParfum(ne, { name:'Rehab', marke:'Initio', beschreibung:'Süchtig machend – Lavendel, Sandelholz und Cashmeran.', duftfamilie:'Holzig Aromatisch', geschlecht:'Unisex', kopf:'Lavendel, Petitgrain', herz:'Cashmeran, Sandelholz', basis:'Moschus, Vanille, Amber', farbe:'#A090B0', bild:'https://cdn.flaconi.de/media/catalog/product/i/n/initio-rehab-eau-de-parfum-90-ml-3701415900035.jpg',
        varianten:[{konz:'Eau de Parfum',mls:{'90ml':210}}] });

    addParfum(ne, { name:'Hacivat', marke:'Nishane', beschreibung:'Fruchtig-holzig – Ananas und Birke in perfekter Balance.', duftfamilie:'Fruchtig Chypre', geschlecht:'Unisex', kopf:'Ananas, Grapefruit, Bergamotte', herz:'Jasmin, Patchouli, Rose', basis:'Eichenmoos, Sandelholz, Birke, Moschus', farbe:'#4A6A4A', bild:'https://cdn.flaconi.net/media/catalog/product/8/6/8681008055487_c.jpg?w=600&q=80',
        varianten:[{konz:'Parfum',mls:{'50ml':155,'100ml':230}}] });

    addParfum(ne, { name:'Ani', marke:'Nishane', beschreibung:'Vanille-Lavendel-Meisterwerk – warm und berauschend.', duftfamilie:'Orientalisch Gourmand', geschlecht:'Unisex', kopf:'Bergamotte, Orangenblüte, Kardamom', herz:'Vanille, Orchidee', basis:'Sandelholz, Tonkabohne, Bourbon-Vanille', farbe:'#D0A880', bild:'https://cdn.flaconi.net/media/catalog/product/8/6/8681008055388_c.jpg?w=600&q=80',
        varianten:[{konz:'Parfum',mls:{'50ml':150,'100ml':225}}] });

    addParfum(ne, { name:'Molecule 01', marke:'Escentric Molecules', beschreibung:'Ein einzelnes Molekül – Iso E Super in reiner Form.', duftfamilie:'Holzig Synthetisch', geschlecht:'Unisex', kopf:'Iso E Super', herz:'Iso E Super', basis:'Iso E Super', farbe:'#F0E8E0', bild:'https://cdn.notinoimg.com/detail_main_mq/escentric-molecules/5060103310074_01-o/molecule-01___151230.jpg',
        varianten:[{konz:'Eau de Toilette',mls:{'30ml':55,'100ml':95}}] });

    addParfum(ne, { name:'Reflection Man', marke:'Amouage', beschreibung:'Frisch, blumig und maskulin-elegant – wie ein Spiegelbild.', duftfamilie:'Blumig Grün', geschlecht:'Herren', kopf:'Rosmarin, Pink Pepper, Neroli', herz:'Jasmin, Iris, Rose, Ylang-Ylang', basis:'Sandelholz, Zedernholz, Vetiver, Moschus', farbe:'#C0C8D8', bild:'https://cdn.flaconi.net/media/catalog/product/7/0/701666410201_c.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'50ml':185,'100ml':285}}] });

    addParfum(ne, { name:'Pegasus', marke:'Parfums de Marly', beschreibung:'Mandel, Vanille und Sandelholz – himmlisch weich.', duftfamilie:'Orientalisch Vanille', geschlecht:'Herren', kopf:'Bergamotte, Heliotrope', herz:'Mandel, Lavendel, Jasmin', basis:'Vanille, Sandelholz, Amber, Moschus', farbe:'#E8D8C0', bild:'https://cdn.flaconi.de/media/catalog/product/p/a/parfums-de-marly-men-pegasus-eau-de-parfum-75-ml-3700578506122.jpg?w=600&q=80',
        varianten:[{konz:'Eau de Parfum',mls:{'75ml':185,'125ml':265}}] });

    console.log('✅ Seed: Parfüm-Kategorien + Artikel + Varianten eingefügt');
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