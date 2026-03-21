// @ts-check
/// <reference path="frontend.d.ts" />

// ── INFO-SEITEN & MAGAZINE-ARTIKEL ────────────────────────────
// Ausgelagert aus main.js – enthält alle statischen Inhalte
// für das Info-Modal (AGB, Datenschutz, Magazine etc.)

/** @type {Record<string, InfoSeite>} */
const infoSeiten = {
    agb: {
        titel: 'AGB',
        inhalt: `
            <h3>Allgemeine Geschäftsbedingungen</h3>
            <p>Stand: März 2026</p>
            <h3>§ 1 Geltungsbereich</h3>
            <p>Diese Allgemeinen Geschäftsbedingungen gelten für alle Bestellungen, die über den Online-Shop AuraScent getätigt werden. Mit Ihrer Bestellung akzeptieren Sie diese AGB.</p>
            <h3>§ 2 Vertragsschluss</h3>
            <p>Die Darstellung der Produkte im Shop stellt kein rechtlich bindendes Angebot dar. Durch Klicken auf „Zur Kasse" geben Sie eine verbindliche Bestellung ab. Der Vertrag kommt zustande, wenn wir Ihre Bestellung per E-Mail bestätigen.</p>
            <h3>§ 3 Preise &amp; Zahlung</h3>
            <p>Alle Preise sind Endpreise inkl. gesetzlicher MwSt. Versandkosten werden gesondert ausgewiesen. Wir akzeptieren Kreditkarte, PayPal, Klarna und Banküberweisung.</p>
            <h3>§ 4 Lieferung</h3>
            <p>Die Lieferung erfolgt innerhalb Deutschlands in 2–4 Werktagen, innerhalb der EU in 5–8 Werktagen. Lieferung an Packstationen ist möglich.</p>
            <h3>§ 5 Widerrufsrecht</h3>
            <p>Sie haben das Recht, binnen 14 Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Zur Wahrung der Frist genügt die rechtzeitige Absendung des Widerrufs.</p>
        `
    },
    datenschutz: {
        titel: 'Datenschutz',
        inhalt: `
            <h3>Datenschutzerklärung</h3>
            <p>Der Schutz Ihrer persönlichen Daten ist uns wichtig. Diese Datenschutzerklärung informiert Sie über Art, Umfang und Zweck der Erhebung personenbezogener Daten.</p>
            <h3>Verantwortlicher</h3>
            <p>AuraScent GmbH, Duftstraße 12, 50667 Köln. E-Mail: datenschutz@aurascent.de</p>
            <h3>Erhobene Daten</h3>
            <p>Wir erheben Daten, die Sie uns beim Kauf, bei der Registrierung oder Kontaktaufnahme mitteilen: Name, E-Mail, Adresse, Zahlungsinformationen.</p>
            <h3>Cookies</h3>
            <p>Unsere Website verwendet technisch notwendige Cookies für den Warenkorb und die Sitzungsverwaltung. Analyse-Cookies werden nur mit Ihrer Einwilligung gesetzt.</p>
            <h3>Ihre Rechte</h3>
            <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gemäß DSGVO.</p>
        `
    },
    impressum: {
        titel: 'Impressum',
        inhalt: `
            <h3>Impressum</h3>
            <p><strong>AuraScent GmbH</strong><br>Duftstraße 12<br>50667 Köln<br>Deutschland</p>
            <p><strong>Geschäftsführer:</strong> Max Duftmann</p>
            <p><strong>Handelsregister:</strong> Amtsgericht Köln, HRB 123456</p>
            <p><strong>USt-IdNr.:</strong> DE123456789</p>
            <p><strong>Kontakt:</strong><br>Telefon: +49 221 123 456 0<br>E-Mail: info@aurascent.de</p>
            <p><strong>Streitschlichtung:</strong> Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit.</p>
        `
    },
    duftberatung: {
        titel: 'Duftberatung',
        inhalt: `
            <h3>Persönliche Duftberatung</h3>
            <p>Sie wissen nicht, welcher Duft zu Ihnen passt? Unsere Duftexperten beraten Sie gerne – kostenlos und unverbindlich.</p>
            <h3>So funktioniert's</h3>
            <ul>
                <li>Füllen Sie unser kurzes Duftprofil-Quiz aus</li>
                <li>Erhalten Sie personalisierte Empfehlungen</li>
                <li>Bestellen Sie Proben Ihrer Favoriten</li>
            </ul>
            <h3>Kontakt</h3>
            <p>E-Mail: beratung@aurascent.de<br>Telefon: +49 221 123 456 1<br>Montag–Freitag, 9–18 Uhr</p>
        `
    },
    rueckgabe: {
        titel: 'Rückgabe',
        inhalt: `
            <h3>Rückgabe &amp; Umtausch</h3>
            <p>Zufriedenheit ist uns wichtig. Sie können ungeöffnete Produkte innerhalb von 30 Tagen zurücksenden.</p>
            <h3>Voraussetzungen</h3>
            <ul>
                <li>Originalverpackung ungeöffnet und unbeschädigt</li>
                <li>Kaufbeleg oder Bestellnummer vorhanden</li>
                <li>Rücksendung innerhalb von 30 Tagen nach Erhalt</li>
            </ul>
            <h3>Ablauf</h3>
            <p>Kontaktieren Sie unseren Kundenservice per E-Mail an retoure@aurascent.de. Sie erhalten ein kostenloses Rücksende-Etikett. Die Erstattung erfolgt innerhalb von 5–7 Werktagen nach Eingang.</p>
        `
    },
    versand: {
        titel: 'Versand',
        inhalt: `
            <h3>Versandinformationen</h3>
            <h3>Lieferzeiten</h3>
            <ul>
                <li><strong>Deutschland:</strong> 2–4 Werktage</li>
                <li><strong>Österreich &amp; Schweiz:</strong> 3–5 Werktage</li>
                <li><strong>EU:</strong> 5–8 Werktage</li>
            </ul>
            <h3>Versandkosten</h3>
            <ul>
                <li><strong>Deutschland:</strong> Kostenloser Versand ab 50 €, sonst 4,95 €</li>
                <li><strong>Österreich &amp; Schweiz:</strong> 6,95 €, ab 75 € kostenlos</li>
                <li><strong>EU:</strong> 9,95 €, ab 100 € kostenlos</li>
            </ul>
            <h3>Versandpartner</h3>
            <p>Wir versenden mit DHL und DPD. Sendungsverfolgung erhalten Sie per E-Mail nach Versand.</p>
        `
    },
    kontakt: {
        titel: 'Kontakt',
        inhalt: `
            <h3>Kontaktieren Sie uns</h3>
            <p>Wir freuen uns über Ihre Nachricht!</p>
            <h3>Kundenservice</h3>
            <p><strong>E-Mail:</strong> info@aurascent.de<br><strong>Telefon:</strong> +49 221 123 456 0<br><strong>Montag–Freitag:</strong> 9–18 Uhr<br><strong>Samstag:</strong> 10–14 Uhr</p>
            <h3>Adresse</h3>
            <p>AuraScent GmbH<br>Duftstraße 12<br>50667 Köln<br>Deutschland</p>
        `
    },
    cookies: {
        titel: 'Cookies',
        inhalt: `
            <h3>Cookie-Richtlinie</h3>
            <p>Wir verwenden Cookies, um Ihnen das beste Einkaufserlebnis zu bieten.</p>
            <h3>Notwendige Cookies</h3>
            <p>Diese Cookies sind für den Betrieb des Shops erforderlich (Warenkorb, Sitzung, Anmeldung).</p>
            <h3>Analyse-Cookies</h3>
            <p>Mit Ihrer Zustimmung setzen wir Cookies ein, um die Nutzung unserer Website zu analysieren und zu verbessern.</p>
            <h3>Einstellungen</h3>
            <p>Sie können Ihre Cookie-Einstellungen jederzeit über die Browser-Einstellungen anpassen oder bestimmte Cookies deaktivieren.</p>
        `
    },
    'ueber-uns': {
        titel: 'Über uns',
        inhalt: `
            <h3>Über AuraScent</h3>
            <p>AuraScent wurde 2024 in Köln gegründet – aus Leidenschaft für Düfte, die mehr sind als nur ein Accessoire.</p>
            <h3>Unsere Mission</h3>
            <p>Wir glauben, dass der richtige Duft Selbstbewusstsein verleiht und Erinnerungen schafft. Deshalb kuratieren wir nur Parfüms, die uns wirklich überzeugen – von etablierten Häusern bis zu aufstrebenden Nischen-Marken.</p>
            <h3>Qualität &amp; Authentizität</h3>
            <p>Alle unsere Produkte sind 100 % Originale, direkt von autorisierten Distributoren bezogen. Kein Graumarkt, keine Fälschungen – garantiert.</p>
        `
    },
    nachhaltigkeit: {
        titel: 'Nachhaltigkeit',
        inhalt: `
            <h3>Nachhaltigkeit bei AuraScent</h3>
            <p>Wir arbeiten aktiv daran, unseren ökologischen Fußabdruck zu minimieren.</p>
            <h3>Verpackung</h3>
            <p>Wir verwenden recycelte und recycelbare Versandmaterialien. Auf unnötiges Plastik verzichten wir vollständig.</p>
            <h3>Versand</h3>
            <p>Alle Sendungen innerhalb Deutschlands werden klimaneutral mit DHL GoGreen versendet.</p>
            <h3>Partner</h3>
            <p>Wir bevorzugen Marken, die auf nachhaltige Inhaltsstoffe und faire Produktionsbedingungen setzen.</p>
        `
    },

    // ── MAGAZINE ARTICLES ─────────────────────────────────────
    'article-kontraste': {
        titel: 'Kontraste',
        isArticle: true,
        inhalt: `
            <div class="mag-hero" style="background:#1D1D1F">
                <div class="mag-hero-inner">
                    <span class="mag-kicker">Essay</span>
                    <h1 class="mag-hero-title">Gegensätze<br>ziehen sich an.</h1>
                    <p class="mag-hero-sub">Warum die spannendsten Düfte aus Widersprüchen entstehen - und was Wissenschaft, Kunst und Parfümerie gemeinsam haben.</p>
                </div>
            </div>
            <div class="mag-body">
                <p class="mag-intro">Es gibt kaum eine olfaktorische Erfahrung, die so unmittelbar fesselt wie der Moment, in dem zwei scheinbar unvereinbare Akkorde aufeinandertreffen. Blumig und ozeanisch. Süß und rauchig. Warm und kalt. In der Parfümerie nennt man das <em>Kontrast-Komposition</em> - ein Prinzip, das älter ist als die moderne Duftindustrie selbst.</p>
                <h2>Die Physik des Duftkontrasts</h2>
                <p>Jeder Duft besitzt eine messbare Verdampfungsrate. Leichte, flüchtige Moleküle - Zitrusnoten, aquatische Akkorde - entfalten sich in Sekunden und erreichen die Nase als erstes Signal. Schwere Moleküle wie Moschus, Amber oder Sandelholz brauchen Wärme und Zeit. Wenn ein Parfümeur diese beiden Pole in einer Komposition vereint, entsteht ein zeitlicher Kontrast: der Duft verändert sich auf der Haut, erzählt eine Geschichte mit Anfang, Wendepunkt und Abschluss.</p>
                <figure class="mag-fig mag-fig-wide">
                    <img src="/assets/images/slideshow/prada-paradoxe.jpg" alt="Duft-Kontraste">
                    <figcaption>Die Spannung zwischen floralen und synthetischen Akkorden - ein Prinzip, das Prada Paradoxe definiert.</figcaption>
                </figure>
                <h2>Blumig trifft Aquatisch</h2>
                <p>Der klassischste aller Kontraste. Blumige Noten - Rose, Jasmin, Iris - stehen für Wärme, Körperlichkeit, Intimität. Aquatische Akkorde dagegen evozieren Weite, Frische, salzig-mineralische Kühle. Vereint man beides, entsteht ein Duft, der gleichzeitig nah und fern wirkt. Guerlain hat dieses Prinzip mit Mon Guerlain perfektioniert: Lavendel und Jasmin treffen auf Vanille und Sandelholz - feminin und doch befreiend offen.</p>
                <blockquote class="mag-quote">
                    <p>„Ein großes Parfüm erzählt keine lineare Geschichte. Es lebt vom Widerspruch."</p>
                    <cite>- Jean-Claude Ellena, Parfümeur</cite>
                </blockquote>
                <h2>Die Rolle der Kopfnote</h2>
                <p>In jeder Kontrastkomposition spielt die Kopfnote eine entscheidende Rolle. Sie ist der erste Eindruck - oft bewusst provokativ gewählt. Bergamotte gegen Pfeffer. Grapefruit gegen Weihrauch. Der initiale Schock zwingt die Nase zur Aufmerksamkeit. Erst danach, in der Herznote, löst sich der Widerspruch auf, findet eine überraschende Harmonie. Die besten Parfümeure der Welt beherrschen diese Technik der verzögerten Auflösung.</p>
                <figure class="mag-fig">
                    <img src="/assets/images/slideshow/terre-dhermes.webp" alt="Olfaktorische Kontraste">
                    <figcaption>Terre d'Hermès: Mineralische Kühle gegen holzige Wärme - ein Kontrast, der seit 2006 fasziniert.</figcaption>
                </figure>
                <h2>Warum wir Kontraste lieben</h2>
                <p>Die Neurowissenschaft hat eine Erklärung. Unser olfaktorisches System - direkt verbunden mit dem limbischen System, dem emotionalen Zentrum des Gehirns - reagiert besonders stark auf unerwartete Reize. Ein Duft, der ausschließlich blumig ist, wird schnell als <em>gewöhnlich</em> klassifiziert. Ein Duft, der Blumen mit etwas Unerwartetem kombiniert - Leder, Rauch, Salz - bleibt im Gedächtnis. Neurowissenschaftler nennen das den <em>Surprise-Arousal-Effekt</em>.</p>
                <p>In der Praxis bedeutet das: Die interessantesten Düfte sind selten die harmonischsten. Sie sind die, die uns fordern. Die uns dazu bringen, ein zweites Mal zu riechen. Die Konversation auslösen.</p>
                <div class="mag-divider"></div>
                <h2>Test: Welcher Kontrast passt zu dir?</h2>
                <p>Beantworte diese drei Fragen für dich selbst - und du weißt, in welche Richtung dein nächster Signaturduft gehen sollte.</p>
                <div class="mag-test">
                    <div class="mag-test-q">
                        <span class="mag-test-num">01</span>
                        <p><strong>Morgens oder Abends?</strong><br>Wenn du eher ein Morgenmensch bist, tendierst du zu frisch-aquatischen Kontrasten. Nachtschwärmer mögen die Spannung zwischen warm-würzigen und kühlen Noten.</p>
                    </div>
                    <div class="mag-test-q">
                        <span class="mag-test-num">02</span>
                        <p><strong>Laut oder leise?</strong><br>Extrovertierte lieben Düfte mit hoher Sillage und maximalem Kontrast - etwa süß gegen rauchig. Introvertierte bevorzugen subtilere Gegensätze: mineralisch gegen holzig.</p>
                    </div>
                    <div class="mag-test-q">
                        <span class="mag-test-num">03</span>
                        <p><strong>Stadt oder Natur?</strong><br>Urbane Typen greifen instinktiv zu synthetisch-metallischen Kontrasten. Naturverbundene finden sich in der Spannung zwischen grünen und erdigen Noten wieder.</p>
                    </div>
                </div>
                <div class="mag-divider"></div>
                <h2>Drei Regeln der Kontrastkomposition</h2>
                <p>Nicht jeder Kontrast funktioniert. Professionelle Parfümeure folgen ungeschriebenen Prinzipien:</p>
                <div class="mag-rules">
                    <div class="mag-rule">
                        <span class="mag-rule-num">I</span>
                        <h3>Balance, nicht Gleichgewicht</h3>
                        <p>Ein Kontrast braucht immer eine dominante und eine unterstützende Seite. 50/50 erzeugt Chaos, nicht Spannung.</p>
                    </div>
                    <div class="mag-rule">
                        <span class="mag-rule-num">II</span>
                        <h3>Die Brücke</h3>
                        <p>Zwischen zwei Polen muss es eine verbindende Note geben - oft eine Basisnote wie Moschus oder Amber, die beide Seiten zusammenhält.</p>
                    </div>
                    <div class="mag-rule">
                        <span class="mag-rule-num">III</span>
                        <h3>Zeitlicher Versatz</h3>
                        <p>Die Kontrast-Partner sollten nicht gleichzeitig erscheinen. Der zeitliche Versatz zwischen Kopf-, Herz- und Basisnote IST der Kontrast.</p>
                    </div>
                </div>
            </div>
        `
    },

    'article-niche': {
        titel: 'Niche Fragrance',
        isArticle: true,
        inhalt: `
            <div class="mag-hero" style="background:#0A0A12">
                <div class="mag-hero-inner">
                    <span class="mag-kicker">Deep Dive</span>
                    <h1 class="mag-hero-title">Beyond<br>Mainstream.</h1>
                    <p class="mag-hero-sub">Was Niche-Parfümerie wirklich bedeutet - eine Reise von Grasse bis Tokio, von 200-Euro-Flakons bis zu den letzten unabhängigen Parfümeuren der Welt.</p>
                </div>
            </div>
            <div class="mag-body">
                <p class="mag-intro">Der Begriff <em>Niche</em> ist zum Marketing-Werkzeug geworden. Jede zweite Marke nennt sich heute „niche" oder „artisanal". Doch hinter dem inflationär verwendeten Label verbirgt sich eine jahrzehntealte Tradition - und eine Philosophie, die das Gegenteil von Massenproduktion ist.</p>
                <h2>Was Niche wirklich bedeutet</h2>
                <p>Im ursprünglichen Sinn bezeichnet Niche-Parfümerie Düfte, die außerhalb der großen Konzerne entstehen. Keine Fokusgruppen. Kein Celebrity-Endorsement. Kein Ziel, möglichst vielen zu gefallen. Stattdessen: ein Parfümeur, eine Vision, ein Duft. Die Marken, die dieses Prinzip begründet haben - Serge Lutens, L'Artisan Parfumeur, Diptyque - haben in den 1990ern eine Gegenbewegung zum uniformen Designer-Duft gestartet.</p>
                <figure class="mag-fig mag-fig-wide">
                    <img src="/assets/images/slideshow/oud-wood.webp" alt="Niche Parfümerie">
                    <figcaption>Oud - eine der teuersten und komplexesten Rohstoffe der Niche-Parfümerie. Gewonnen aus dem Harz infizierter Adlerholzbäume.</figcaption>
                </figure>
                <h2>Die Rohstoffe</h2>
                <p>Der entscheidende Unterschied liegt in den Ingredienzen. Während Designer-Düfte zu 80–90 % auf synthetischen Molekülen basieren (was per se nichts Schlechtes ist), arbeiten Niche-Häuser häufiger mit natürlichen Essenzen aus Grasse, dem Oman oder Indien. Echter Oud. Türkische Rose. Hand-extrahierter Jasmin aus Ägypten. Diese Rohstoffe kosten ein Vielfaches - echter Oud liegt bei 30.000 bis 80.000 Euro pro Kilogramm.</p>
                <blockquote class="mag-quote">
                    <p>„Niche ist keine Preisklasse. Es ist eine Haltung."</p>
                    <cite>- Frédéric Malle, Éditions de Parfums</cite>
                </blockquote>
                <h2>Die Konzentrationsfrage</h2>
                <p>Niche-Marken bieten häufig höhere Konzentrationen an: Extrait de Parfum (20–40 % Duftöl) statt Eau de Toilette (5–15 %). Das bedeutet nicht nur längere Haltbarkeit auf der Haut, sondern auch eine andere olfaktorische Qualität. Ein Extrait entfaltet sich langsamer, bleibt näher am Körper - ein intimer, fast privater Duft, den nur entdeckt, wer nah genug kommt.</p>
                <figure class="mag-fig">
                    <img src="/assets/images/slideshow/burberry-hero.jpg" alt="Parfüm Herstellung">
                    <figcaption>Zwischen Designer und Niche: Die Grenzen verschwimmen - doch die Philosophie bleibt unterscheidbar.</figcaption>
                </figure>
                <h2>Die großen Independents</h2>
                <p>Wer Niche-Parfümerie verstehen will, muss die Unabhängigen kennen. Hier eine unvollständige, subjektive Auswahl der wichtigsten Häuser - und was sie ausmacht:</p>
                <div class="mag-brands">
                    <div class="mag-brand">
                        <h3>Maison Francis Kurkdjian</h3>
                        <p>Gegründet 2009 vom gleichnamigen Parfümeur. Bekannt für Baccarat Rouge 540 - einen Duft, der Niche in den Mainstream trug, ohne seine Seele zu verlieren. Kurkdjian verbindet französische Eleganz mit unkonventionellen Akkorden.</p>
                    </div>
                    <div class="mag-brand">
                        <h3>Nishane</h3>
                        <p>Aus Istanbul. Verbindet osmanische Dufttradition mit europäischer Parfüm-Technik. Extrait-Konzentrationen als Standard. Jeder Duft ist eine Hommage an die türkische Kultur - von Hacivat (energisch-fruchtig) bis Ani (vanillig-warm).</p>
                    </div>
                    <div class="mag-brand">
                        <h3>Xerjoff</h3>
                        <p>Italienisches Luxushaus. Bekannt für opulente Flakon-Designs und kompromisslose Rohstoffqualität. Ihr Alexandria II ist ein monumentaler Amber-Duft - hergestellt mit Rohstoffen, die älter sind als die Marke selbst.</p>
                    </div>
                    <div class="mag-brand">
                        <h3>Byredo</h3>
                        <p>Gegründet von Ben Gorham in Stockholm. Skandinavischer Minimalismus trifft auf emotionale Düfte. Gypsy Water und Mojave Ghost haben eine ganze Generation an Niche-Parfümerie herangeführt.</p>
                    </div>
                </div>
                <div class="mag-divider"></div>
                <h2>Niche vs. Designer: Ein Vergleich</h2>
                <div class="mag-compare">
                    <div class="mag-compare-col">
                        <h3>Designer</h3>
                        <ul>
                            <li>Fokusgruppen-getestet</li>
                            <li>Breite Zielgruppe</li>
                            <li>Hohe Produktionsvolumen</li>
                            <li>EdT als Standard</li>
                            <li>Markenbotschafter &amp; Werbung</li>
                            <li>€ 50–150</li>
                        </ul>
                    </div>
                    <div class="mag-compare-col">
                        <h3>Niche</h3>
                        <ul>
                            <li>Parfümeur-Vision</li>
                            <li>Spezifische Ästhetik</li>
                            <li>Limitierte Auflagen</li>
                            <li>EdP / Extrait als Standard</li>
                            <li>Mundpropaganda &amp; Community</li>
                            <li>€ 120–400+</li>
                        </ul>
                    </div>
                </div>
                <div class="mag-divider"></div>
                <h2>3 Zeichen, dass ein Duft wirklich Niche ist</h2>
                <div class="mag-test">
                    <div class="mag-test-q">
                        <span class="mag-test-num">01</span>
                        <p><strong>Der Parfümeur ist bekannt.</strong><br>Bei echten Niche-Häusern steht der Name des Parfümeurs oft gleichberechtigt neben der Marke. Es ist eine Autorensignatur, kein anonymes Laborprodukt.</p>
                    </div>
                    <div class="mag-test-q">
                        <span class="mag-test-num">02</span>
                        <p><strong>Die Inhaltsstoffe sind transparent.</strong><br>Niche-Marken kommunizieren offen, welche Rohstoffe sie verwenden - und woher diese stammen. Provenienz ist Teil der Geschichte.</p>
                    </div>
                    <div class="mag-test-q">
                        <span class="mag-test-num">03</span>
                        <p><strong>Der Duft polarisiert.</strong><br>Ein Niche-Duft, der jedem gefällt, ist kein Niche-Duft. Echte Niche-Parfümerie nimmt bewusst in Kauf, dass nicht jeder Mensch den Duft tragen will.</p>
                    </div>
                </div>
            </div>
        `
    },

    'article-progress': {
        titel: 'Discover the Process',
        isArticle: true,
        inhalt: `
            <div class="mag-hero" style="background:#2C1810">
                <div class="mag-hero-inner">
                    <span class="mag-kicker">Behind the Scenes</span>
                    <h1 class="mag-hero-title">Discover<br>the Process.</h1>
                    <p class="mag-hero-sub">Vom Rohmaterial zum fertigen Flakon - wie ein Parfüm entsteht. Eine Reise durch die unsichtbare Handwerkskunst der Parfümerie.</p>
                </div>
            </div>
            <div class="mag-body">
                <p class="mag-intro">Ein einziger Milliliter Parfüm kann Hunderte von Inhaltsstoffen enthalten. Jeder davon wurde ausgewählt, dosiert, getestet - oft über Monate oder Jahre hinweg. Was im Flakon so selbstverständlich wirkt, ist das Ergebnis eines Prozesses, der Wissenschaft, Kunst und Handwerk vereint.</p>
                <h2>Schritt 1: Die Idee</h2>
                <p>Jedes Parfüm beginnt mit einem Brief - einem Dokument, das die Vision beschreibt. „Ein sommerlicher Duft für selbstbewusste Frauen" wäre ein Brief. „Die Erinnerung an eine regennasse Bibliothek in Oxford" ein anderer. Die besten Briefs sind präzise genug, um Richtung zu geben, aber offen genug, um den Parfümeur nicht einzuschränken. In großen Häusern schreibt das Marketing den Brief. In Niche-Manufakturen oft der Parfümeur selbst.</p>
                <figure class="mag-fig mag-fig-wide">
                    <video src="/videos/perfume-hero.mp4" muted autoplay loop playsinline preload="metadata"></video>
                    <figcaption>Der Herstellungsprozess eines Duftes - von der ersten Skizze bis zum fertigen Flakon.</figcaption>
                </figure>
                <h2>Schritt 2: Die Rohstoffe</h2>
                <p>Ein moderner Parfümeur hat Zugriff auf rund 3.000 bis 4.000 Rohstoffe - natürliche und synthetische. Die Auswahl ist der erste kreative Akt. Natürliche Essenzen werden durch Destillation, Enfleurage oder CO2-Extraktion gewonnen. Synthetische Moleküle entstehen im Labor und ermöglichen Noten, die in der Natur nicht existieren: metallische Frische, ozeanische Tiefe, sauberes Moschus.</p>
                <div class="mag-stats">
                    <div class="mag-stat">
                        <span class="mag-stat-num">3.000+</span>
                        <span class="mag-stat-label">verfügbare Rohstoffe</span>
                    </div>
                    <div class="mag-stat">
                        <span class="mag-stat-num">600</span>
                        <span class="mag-stat-label">Stunden pro Komposition (Ø)</span>
                    </div>
                    <div class="mag-stat">
                        <span class="mag-stat-num">1.200</span>
                        <span class="mag-stat-label">Modifikationen bis zum Endprodukt</span>
                    </div>
                </div>
                <h2>Schritt 3: Die Komposition</h2>
                <p>Der Parfümeur arbeitet an einem Organ - einem halbkreisförmigen Regal mit Hunderten kleiner Fläschchen. Jedes enthält einen Rohstoff in standardisierter Verdünnung. Die Arbeit ähnelt dem Komponieren von Musik: Es gibt keine festen Regeln, aber etablierte Harmonien. Ein Akkord aus Bergamotte, Rosenöl und Moschus klingt „klassisch". Ersetze die Rose durch Safran, und der Charakter verändert sich fundamental.</p>
                <blockquote class="mag-quote">
                    <p>„Parfümerie ist die einzige Kunst, die einen unsichtbaren Rohstoff in Emotion verwandelt."</p>
                    <cite>- Jacques Polge, ehem. Chanel-Parfümeur</cite>
                </blockquote>
                <h2>Schritt 4: Die Makeration</h2>
                <p>Nachdem die finale Formel feststeht, wird der Duftkonzentrat in Alkohol gelöst und für Wochen oder Monate gelagert - die sogenannte Makeration. In dieser Zeit verbinden sich die Moleküle, scharfe Kanten glätten sich, der Duft „reift" wie ein guter Wein. Manche Niche-Häuser mazerieren ihre Düfte sechs Monate und länger. Industrielle Hersteller verkürzen diesen Prozess auf wenige Tage.</p>
                <figure class="mag-fig">
                    <img src="/assets/images/slideshow/oud-wood.webp" alt="Rohstoffe der Parfümerie">
                    <figcaption>Oud-Harz - einer der wertvollsten natürlichen Rohstoffe. Seine Gewinnung dauert Jahrzehnte.</figcaption>
                </figure>
                <h2>Schritt 5: Der Flakon</h2>
                <p>Die Verpackung ist mehr als Hülle. Sie ist Teil der Erzählung. Baccarat-Kristall bei MFK. Handbemaltes Porzellan bei Xerjoff. Schlichtes Apotheker-Glas bei Byredo. Der Flakon kommuniziert die Philosophie der Marke - noch bevor der Duft die Nase erreicht. In der Niche-Parfümerie gilt: Der Flakon darf auffallen, aber nie lauter sein als der Duft.</p>
                <div class="mag-divider"></div>
                <h2>Die Duftpyramide - erklärt</h2>
                <p>Jedes Parfüm folgt dem Prinzip der Duftpyramide. Dieses Modell beschreibt, wie sich ein Duft über die Zeit auf der Haut verändert:</p>
                <div class="mag-pyramid">
                    <div class="mag-pyramid-level mag-pyramid-top">
                        <h3>Kopfnote</h3>
                        <p>Die ersten 5–15 Minuten. Leichte, flüchtige Moleküle. Hier entscheidet sich der erste Eindruck. Typisch: Zitrusfrüchte, Kräuter, leichte Gewürze.</p>
                    </div>
                    <div class="mag-pyramid-level mag-pyramid-mid">
                        <h3>Herznote</h3>
                        <p>15 Minuten bis 3–4 Stunden. Das Herzstück der Komposition. Hier liegt der eigentliche Charakter des Duftes. Typisch: Blüten, Früchte, Gewürze.</p>
                    </div>
                    <div class="mag-pyramid-level mag-pyramid-base">
                        <h3>Basisnote</h3>
                        <p>Ab Stunde 3 bis zum Abklingen. Schwere, langlebige Moleküle, die die Foundation bilden. Typisch: Hölzer, Harze, Moschus, Amber, Vanille.</p>
                    </div>
                </div>
                <div class="mag-divider"></div>
                <h2>Glossar: Die wichtigsten Begriffe</h2>
                <div class="mag-glossary">
                    <dl>
                        <dt>Sillage</dt>
                        <dd>Die „Duftfahne" - wie weit ein Parfüm im Raum wahrnehmbar ist. Hohe Sillage = spürbar auf mehrere Meter.</dd>
                        <dt>Longevity</dt>
                        <dd>Die Haltbarkeit auf der Haut. Gemessen in Stunden. EdT: 3–5h, EdP: 6–8h, Extrait: 8–12h+.</dd>
                        <dt>Akkord</dt>
                        <dd>Eine harmonische Kombination aus mindestens drei Rohstoffen, die zusammen einen neuen, eigenständigen Geruch erzeugen.</dd>
                        <dt>Drydown</dt>
                        <dd>Der finale Zustand des Duftes nach dem Verdampfen aller flüchtigen Noten. Was Stunden nach dem Auftragen bleibt.</dd>
                        <dt>Animalisch</dt>
                        <dd>Noten, die tierische Wärme evozieren - Moschus, Zibet, Castoreum. In der modernen Parfümerie meist synthetisch repliziert.</dd>
                    </dl>
                </div>
            </div>
        `
    }
};
