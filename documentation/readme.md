# NoName Shop – Datenbankarchitektur

## ER-Diagramm

```mermaid
erDiagram
    kategorien ||--o{ artikel : "enthält"
    artikel ||--o{ artikel_varianten : "hat Varianten"
    artikel ||--o{ wishlist : "gemerkt"
    users ||--o{ wishlist : "hat"
    users ||--o{ bestellungen : "gibt auf"
    bestellungen ||--o{ bestellung_artikel : "enthält"
    artikel_varianten ||--o{ bestellung_artikel : "referenziert"

    kategorien {
        INTEGER id PK
        TEXT name
        TEXT slug UK
        TEXT groessen_typ "kleidung | schuhe | einheitsgroesse"
        TEXT highlight_titel
        TEXT highlight_text
        TEXT highlight_farbe
    }

    artikel {
        INTEGER id PK
        INTEGER kategorie_id FK
        TEXT name
        TEXT beschreibung
    }

    artikel_varianten {
        INTEGER id PK
        INTEGER artikel_id FK
        TEXT farbe "Hex-Code z.B. #F5F5F0"
        TEXT groesse "XS-XXL | 37-48 | One Size"
        REAL preis
        INTEGER bestand "Default 10"
        TEXT bild_url "Platzhalter für Produktbild"
    }

    users {
        INTEGER id PK
        TEXT name
        TEXT email UK
        TEXT salt
        TEXT passwort "bcrypt Hash"
        TEXT rolle "user | admin"
        TEXT erstellt_am
    }

    bestellungen {
        INTEGER id PK
        INTEGER user_id FK "nullable für Gäste"
        TEXT datum
        REAL gesamt
    }

    bestellung_artikel {
        INTEGER id PK
        INTEGER bestellung_id FK
        INTEGER variante_id FK "nullable"
        TEXT artikel_name "Snapshot"
        TEXT farbe "Snapshot"
        TEXT groesse "Snapshot"
        REAL preis "Snapshot zum Bestellzeitpunkt"
        INTEGER menge
    }

    wishlist {
        INTEGER id PK
        INTEGER user_id FK
        INTEGER artikel_id FK
    }
```

## Größen-Mapping

| Kategorie-Typ     | Größen                                    |
|--------------------|-------------------------------------------|
| `kleidung`         | XS, S, M, L, XL, XXL                     |
| `schuhe`           | 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48 |
| `einheitsgroesse`  | One Size                                  |

## Varianten-Konzept

Jeder Artikel besitzt mehrere **Varianten** – eine pro Kombination aus Farbe und Größe.  
Beispiel: Ein T-Shirt mit 2 Farben und 6 Größen erzeugt 12 Varianten.

- **Warenkorb** speichert `variante_id` + `menge` in der Session
- **Bestellungen** halten Snapshots (Name, Farbe, Größe, Preis) für Nachvollziehbarkeit
- **Bestand** wird pro Variante geführt (Default: 10 Stück)
- **Bilder** sind über `bild_url` pro Variante vorbereitet (skalierbar)

## Zuordnung Kategorien → Größen

| Kategorie     | Slug       | Größen-Typ        |
|---------------|------------|--------------------|
| T-Shirts      | tshirts    | kleidung           |
| Hosen         | hosen      | kleidung           |
| Jacken        | jacken     | kleidung           |
| Schuhe        | schuhe     | schuhe             |
| Caps & Hüte   | caps       | einheitsgroesse    |
| Pullover      | pullover   | kleidung           |
