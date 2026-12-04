# TEKU Website – verbindliche Übergabe für die Clickdummys

**Dokumentrevision:** 32 · **Stand:** 03.12.2026
**Ausgangsbasis dieses Umzugs:** areich135/GPT@32cc0b25e4d64f1daefea6643b0adda57893d4e4; aktuelle Änderungen siehe README-Changelog
**Repository:** https://github.com/areichpp/teku-clickdummys · **Arbeitsbranch:** main

Diese Übergabe soll einen neuen Chat arbeitsfähig machen, ohne den gesamten alten Verlauf zu laden. Sie beschreibt den freigegebenen Stand, die bewussten Unterschiede zwischen den Produktbereichen und die Grenzen des Dummys. Vor jeder Aufgabe den aktuellen Remote-Stand prüfen: Eine im ChatGPT-Projekt hochgeladene Kopie kann älter sein als die Datei im Repository.

**Leseweg:** Immer Abschnitte 1–3 und die Dateikarte in Abschnitt 11 beachten. Anschließend die Abschnitte zum konkreten Auftrag lesen. Alte Versionsordner, alle Produktdaten und sämtliche Quellen nicht pauschal laden.

## 1. Ziel, Umfang und Arbeitsprinzip

Die Clickdummys dienen der schnellen Abstimmung responsiver TEKU-Kategorie- und Produktdetailseiten mit Grafik, Marketing und Vertrieb. Zielgruppe sind B2B-Kunden im Gartenbau. Neue Inhalte und Funktionen müssen in der bestehenden TEKU-Gestaltung umgesetzt werden.

Es handelt sich um statische HTML/CSS/JavaScript-Seiten ohne Build-System, Framework oder Anfrage-Backend. Für kleinere Aufgaben keine Neuimplementierung oder Migration beginnen. Der Produktivauftritt mit Magnolia und die PIM-Datenpflege in Contentserv sind ein anderer Umsetzungskontext; dieses Repo ist kein Zugriff auf deren Backend.

Der Nutzer möchte direkte, zügige Umsetzung mit kurzen Statusmeldungen. Bei ausreichenden Angaben anfangen. Nur wesentlich fehlende Informationen klären. Bei „nur schnell anpassen“ keine zusätzlichen Gestaltungsänderungen, neuen Produktinformationen oder Funktionsumbauten einführen.

### Welche Quelle entscheidet?

| Gegenstand | Maßgebliche Quelle |
|---|---|
| Konkreter Änderungsumfang | Neuester ausdrücklicher Nutzerauftrag |
| Freigegebene Gestaltung | Aktuell zum Auftrag gelieferter XD-Screenshot bzw. freigegebene Grafik; ergänzend bestehender Code |
| Aktuell implementiertes Verhalten | Geprüfter aktueller Repository-Stand |
| Produktfakten, Maße, Zertifikate, Zuordnungen | Aktuelle freigegebene Nutzerdaten oder Originalquelle je Artikel/Variante |
| Frühere Entscheidungen | Diese Übergabe und die verlinkten Fachdokumente |
| Allgemeines TEKU-Vorgehen | TEKU Website Builder, sofern verfügbar; er ersetzt weder Quellenprüfung noch echte Werkzeuge |

Ein neuer Screenshot ändert nicht automatisch sämtliche darin sichtbaren Texte oder Funktionen. Nur die beauftragten Änderungen übernehmen. Alte Kommentare wie „Punkte statt Linie“ sind durch spätere Nutzerentscheidungen überholt. Bei einem echten Widerspruch den Konflikt konkret benennen; keine stillschweigende fachliche Umdeutung.

Keine erfundenen Produktdaten, Patenttexte, Siegel, Bilder, Verkaufsargumente oder Kompatibilitäten. Unbekannte Sachinformationen nicht mit plausiblen Annahmen füllen. Falls eine erforderliche Tatsache fehlt: „zu diesem Thema liegen mir leider keine Informationen vor.“ Anschließend die konkrete fehlende Quelle nennen.

## 2. Produktbereiche, URLs und Versionierung

| Bereich | Aktueller Stand | Aktuelle Dateien | Öffentlicher Einstieg |
|---|---|---|---|
| Startseite | V2 | startseite/ | https://areichpp.github.io/teku-clickdummys/startseite/?version=v2 |
| Kategorie Rundtöpfe | V2 | kategorie-rundtoepfe/ | https://areichpp.github.io/teku-clickdummys/kategorie-rundtoepfe/?version=v2 |
| Rundtöpfe, Serie VCG | V14 | Repository-Stamm | https://areichpp.github.io/teku-clickdummys/?version=v14 |
| Anzuchtpaletten, Serie BP | V7 | bp/ | https://areichpp.github.io/teku-clickdummys/bp/?version=v7 |
| Transport- und Kulturtrays, Serie ST | V2 | st/ | https://areichpp.github.io/teku-clickdummys/st/?version=v2 |
| Ampeln, Serie MAO | V3 | mao/ | https://areichpp.github.io/teku-clickdummys/mao/?version=v3 |
| Untersetzer, Serie MUK | V3 | muk/ | https://areichpp.github.io/teku-clickdummys/muk/?version=v3 |
| Hänger MHB/MHI/A | V3 | mhb/ | https://areichpp.github.io/teku-clickdummys/mhb/?version=v3 |
| Stockhalter, Serie SH | V2 | sh/ | https://areichpp.github.io/teku-clickdummys/sh/?version=v2 |
| Stützgitter, Serie STG | V2 | stg/ | https://areichpp.github.io/teku-clickdummys/stg/?version=v2 |

Der Umschalter hat acht Produktdetail-Entwürfe, „Startseite“ und „Kategorie Rundtöpfe“. Startseite V2 bietet die sechs bisherigen Kategorie-Kacheln und ein durchsuchbares Serien-/Kategorien-Dropdown. Die weiße Scrollleiste folgt der Greta-Vorlage vom 03.12.2026: marineblaue Dreieckspfeile oben/unten, 17 px breiter abgerundeter Griff (mindestens 38 px hoch), ohne zweite native Scrollbar. Pfeile, Ziehen, Mausrad und Tastatur bedienen denselben Listen-Scrollstand; Suche und Auswahl bleiben erhalten. Es enthält alle 19 vorhandenen Rundtopfserien sowie die weiteren vorhandenen Dummy-Bereiche und die sechs Hauptkategorien. Gruppen-/Serienbezeichnungen sind durchsuchbar; Leerzeichen und Bindestriche werden ignoriert. Rundtopfserien öffnen Kategorie V2 mit abwählbarem Serienfilter; VCG führt von dort nach V14 und übernimmt weiterhin alle gewählten Filter und die Maßeinheit. V2-Kacheln bieten zusätzlich eine Inline-Demoanfrage für einen vorhandenen Artikel und seine Farbe. Die beiden Kartenbuttons sind seit 03.12.2026 von 40 auf 30 px Höhe reduziert (−25 %); Beschriftungen und Formularablauf bleiben erhalten. Weitere Einzelserien verlinken auf die hinterlegten Originalziele. ST V2 bleibt ein eigener Datenbestand; GP ist nicht umgesetzt.

Archivierung: Startseite V1 unter `startseite/v1.html`, Kategorie V1 unter `kategorie-rundtoepfe/v1.html`, VCG V12 unter `v12.html`. Diese HTML-Dateien sind bytegleich zum bisherigen Einstieg und verwenden die unveränderten bisherigen Runtime-Dateien. Startseite/Kategorie V2 behalten ihre eigenen Skripte; alle aktuellen PDPs laden die gemeinsame neue Anfragegrundlage gemäß Abschnitt 5.4. Rundtöpfe V1–V11 bleiben unter `versions/v1/` bis `versions/v11/`, BP V1–V5 unter `bp/versions/`. Die aktuellen Einstiege liegen im jeweiligen Bereichsstamm. `version-switch.js` ordnet die Versionen zu und erhält Queryparameter/Artikelanker beim Wechsel.

ST V1 liegt als funktional unveränderte Kopie des bisherigen Einstiegs unter `st/v1.html`, mit denselben unveränderten Runtime-Dateien und Assets. V2 bleibt unter `st/` und lädt zusätzlich `st/v2.js/css`. Alte `st/?version=v1`-Links werden einschließlich weiterer Queryparameter und Artikelanker auf V1 umgeleitet. Die neuen Zeichnungen und Tooltips werden ausschließlich in V2 geladen.

Die unmittelbar vorherigen Stände sind zusätzlich unter `v13.html`, `bp/v6.html`, `mao/v2.html` und jeweils `muk/mhb/sh/stg/v1.html` erhalten. Ihre Feature-Skripte, Styles und Daten sind unverändert; ausschließlich der Cacheparameter des gemeinsamen Versionsumschalters wurde erneuert, damit alte Cacheeinträge den Rückwechsel zur neuen Version nicht verdecken. Aktuell: VCG V14, BP V7, ST V2, MAO V3, MUK/MHB V3, SH/STG V2.

MUK und Hänger V2 liegen unter `muk/v2.html` und `mhb/v2.html`. Sie behalten die Produktkacheln und die gemeinsame Listen-/Anfrage-Runtime. Der Zubehörkatalog ist auch in V2 aktuell, damit sich in V3 gespeicherte Varianten in der gemeinsamen Merkliste weiter auflösen lassen.

MAO V1 liegt unter `mao/v1.html` auf derselben Verzeichnisebene wie V2, damit die relativen Daten-, Asset- und Skriptpfade erhalten bleiben. Bisherige Links wie `mao/?version=v1#article-3` werden einschließlich Artikelanker auf die V1 umgeleitet.

**Versionsregeln:**

- Für inhaltliche/funktionale Neuerungen künftig eine neue Version mit funktionsfähig erhaltenem Vorgänger anlegen (Nutzerpräzisierung 03.12.2026). Reine Korrekturen dürfen die aktuelle Version aktualisieren, sofern keine neue Version verlangt ist.

- „V10 aktualisieren“, „nur das anpassen“: die genannte aktuelle Version ändern; keine zusätzliche Version erfinden.
- „Neue Version erstellen“: den bisherigen aktuellen Stand zuerst funktionsfähig sichern, danach neue Zuordnung und Auswahl ergänzen.
- Der nächste freie Versionsname muss aus dem tatsächlichen Umschalter abgeleitet werden, nicht aus dieser Übergabe geraten werden.
- Frühere Stände einschließlich ihrer eigenen Assets und Skripte nicht nachträglich mit neuen Produktfunktionen überschreiben.
- Der gemeinsame Versionsumschalter wirkt auch auf Archivseiten. Änderungen dort erfordern einen gezielten Routingcheck.
- Eine Änderung an VCG gilt nicht automatisch für BP. Gemeinsame Gestaltung bedeutet keine Erlaubnis, alle bewussten Unterschiede ohne Auftrag zu beseitigen.

## 3. Unbedingt erhalten: Entscheidungen und bewusste Unterschiede

| Thema | Rundtöpfe V14 | Anzuchtpaletten BP V7 |
|---|---|---|
| Erste Werte in der Artikelzeile | Durchmesser, Höhe, Volumen | Länge, Breite, Höhe der Anzuchtpalette mit Maßskizze |
| Erster Aufklappbereich | „Technische Daten“ | „Technische Daten“ |
| Farbausführungen | „Varianten“ | „Varianten“ |
| Dritter Bereich | „Passende Trays“ | „Aushebeplatte“; ohne Zuordnung deaktiviert |
| Öffnen/Schließen | Blauer SVG-Pfeil rechts neben dem Text | Ebenso; ohne Ein-/Ausblendtext, fehlende Aushebeplatte bleibt deaktiviert |
| Weißer Zeiger unter aktivem Bereich | Umgesetzt; folgt dessen Buttonmitte | Nicht allein wegen VCG automatisch nachrüsten |
| Anfrage-CTA | Muster und Angebot gleichwertig magenta/weiß | Muster und Angebot gleichwertig magenta/weiß |
| Kompakte rechte Listenleiste bei offenem Filter | Umgesetzt | Umgesetzt |
| Anfrageformular | Ganz oben in der SKU-Spalte; Anfrageart, Mengen je Artikel/Farbe, dann Kontaktdaten in Schritt 1 | Gleiches Inline-Formular mit laufendem Fortschritt; Adresse in Schritt 2 |
| Rechner | Kreisgeometrie | Rechteckgeometrie, inkl. Pflanzenzahl |
| Passende Produkte | Seitliche blaue Pfeile + von links füllender Balken | Äußere Pfeile + Positionsbalken für mehrere Aushebeplatten vorbereitet; derzeit höchstens eine je Artikel |

Diese Unterschiede sind Bestandsbeschreibung, keine automatisch auszuführende To-do-Liste. Wenn der Nutzer künftig ausdrücklich Einheitlichkeit verlangt, den dann beauftragten Umfang anpassen und die Tabelle aktualisieren.

## 4. Gestaltung, Layout und responsive Grenzen

### 4.1 Aus dem Code belegte Basis

| Eigenschaft | Bestehender Wert / Ort |
|---|---|
| Schrift | Aeonik, lokale Regular/Bold/Thin-WOFF2; Fallback Arial/sans-serif |
| Marine | --navy: #123361 |
| Magenta | --pink: #df359b |
| Grün | --green: #4eae94 |
| Dezente Textfarbe | --muted: #627797 |
| Verlauf | #0e2856 → #285f70 → #50ac92 in styles.css |
| Gemeinsame XD-Ausrichtung | catalog-xd.css und dessen --xd-Variablen |
| Karten-/CTA-Details | Bereichsspezifische letzte CSS-Dateien; nicht nur styles.css lesen |

Diese Werte beschreiben den geprüften Dummy, nicht automatisch die vollständige unternehmensweite CI. Neue Farben, Fonts, Schatten oder Rundungen nicht ohne Vorlage einführen. Vorhandene originale Produktbilder und Icons wiederverwenden; für neue Funktionspfeile saubere SVGs. Keine Emojis oder schlecht darstellbaren Unicode-Ersatzzeichen.

### 4.2 Fluchten und rechte Kacheln

Alle acht aktuellen PDPs nutzen für Serienkopf und Inhaltspanels wieder `--xd-left` und `--xd-main` aus dem Katalograster. Die zwischenzeitliche Zentrierung mit 78,6 % Breite ist überholt. Die linke Außenkante der Marketingkarte fluchtet mit dem Filter; die rechte Außenkante der Galerie mit dem rechten SKU-Rand bei eingeklapptem Filter. Beim Öffnen des Filters bleibt der Serienkopf unverändert. SKU-Liste und kompakte rechte Listenleiste nutzen den bisherigen breiteren Katalograhmen. Titel, Kartenabstand und Rundungen folgen wieder den Proportionen der gelieferten Filter-Screenshots vom 01.12.2026.

Desktop bei eingeklapptem Filter:

- Der kompakte Filter beginnt bündig unter dem linken Hero-Kasten.
- Filter und Varianten zusammen orientieren sich an der Hero-Breite.
- Die Varianten reichen rechts bis zur Flucht des Produktbildkastens.
- Angebote, Muster, Merkliste und Kontakt stehen zusätzlich rechts daneben.
- Bei geschlossener Anfrage beginnt die erste Artikelzeile auf derselben Ebene wie Filter und rechte Kacheln. Die offene V12-Anfrage steht als erster Bereich der SKU-Spalte; sämtliche Produktzeilen folgen darunter. Kein einzelner angefragter SKU bleibt über dem Formular stehen.

VCG V14 (wie V13): Der linke Filter läuft ab 701 px in beiden Zuständen innerhalb des SKU-Bereichs mit. Kurze Filter bleiben bei 20 px; lange Filter scrollen mit der Seite, bis ihr unteres Ende im Sichtfeld liegt, und werden dann sticky. `filter-sticky-host` nutzt die bereits gemessene `--sku-list-height` der rechten Spalten und begrenzt den Filter auf den letzten SKU. Der Filter hat immer seine vollständige natürliche Höhe, `max-height:none` und `overflow:visible`; kein eigener Scrollbalken. Ein ResizeObserver in `vcg-current.js` misst die Filterhöhe und aktualisiert Sticky-Offset und Mindesthöhe seines Hosts. Ist die SKU-Liste kürzer als der Filter, darf dieser vollständig darunter hinausragen. Unter 701 px ist nur die kompakte linke Leiste sticky (12 px Abstand); der ausgeklappte Filter steht wegen des einspaltigen Rasters weiterhin oberhalb der Artikel. Die übrigen PDPs und VCG V12 behalten ihren statischen linken Filter.

Die rechten Spalten sind unverändert durch `selection-sidebar-host` und `selection-rail-host` auf die tatsächlich sichtbare SKU-Liste begrenzt. Oberkante bündig mit dem Anfang der SKU-Spalte, beim Scrollen sticky mit 20 px Abstand; Unterkante höchstens am unteren Rand der letzten `.product-row`, einschließlich geöffneter Details und einer dort folgenden Anfrage. `catalog-update.js` berücksichtigt den sichtbaren Formularunterrand zusätzlich, wenn die Anfrage nach dem letzten SKU steht. Nachfolgende Katalogabstände, Sammelbuttons, Listen unterhalb der Produkte und Empfehlungen gehören nicht zur Sticky-Grenze. Ein `ResizeObserver` aktualisiert `--sku-list-height` bei Filter-, Detail- oder Breitenänderungen. Auf Desktop kein Scroll-Handler für die Positionierung. Volle Listen bleiben bei Bedarf intern scrollbar. **Ausnahme seit 20.11.2026:** Ist die sichtbare SKU-Liste kürzer als die rechte Kartenleiste (begrenzt auf die Viewporthöhe), setzt `catalog-update.js` die Klasse `short-sku-list`. Dann folgen die rechten Karten dem normalen Dokumentfluss, dürfen unter den letzten SKU reichen und haben keinen inneren Scrollbalken. Gilt dynamisch auch nach Filteränderungen, insbesondere für die zwei MUK-Artikel. Längere Listen behalten ihre bisherigen Sticky-Grenzen. Ein gemeinsamer ResizeObserver beobachtet Ergebnisse, Sidebar und Kartenstapel.

Der untere Empfehlungsblock der Rundtöpfe und seine Überschrift fluchten mit der linken/rechten Außenkante der SKU-Spalte. `catalog-update.js` misst hierfür die `.results-column` und setzt `--sku-column-left` und `--sku-column-width`. Bei Breiten- oder Filterwechsel neu ausrichten; bei ausgeblendetem Variantenpanel responsive Fallbackwerte verwenden. BP hat derzeit keinen eigenen Empfehlungsblock.

Bei geöffnetem Filter nimmt der breite Filter links mehr Platz ein. Die volle rechte Kachelspalte verschwindet; die Varianten dürfen den freigegebenen Platz nutzen. Das starre Übertragen einzelner Desktop-Pixelwerte auf alle Breiten vermeiden.

Bei 700 px und schmaler bleibt der aufgeklappte Filter im Dokumentfluss; VCG V13 hält die kompakte Leiste innerhalb der SKU-Liste sticky, die übrigen PDPs bleiben in beiden Zuständen statisch. Die horizontale mobile Schnellzugriffsleiste wird zwischen erstem und letztem SKU begrenzt und außerhalb dieses Bereichs ausgeblendet. Volle Listen dürfen weiterhin unter die Produktansicht rücken.

catalog-xd.css regelt unter anderem Breakpoints bei 1350, 1100 und 700 px. Bei schmaleren Breiten können die vollständigen Listen unter die Produktansicht rücken. Das ist bestehendes responsives Verhalten und kein Grund, eine volle Desktop-Seitenleiste auf Mobilgeräten zu erzwingen.

### 4.3 Anfrage-Buttons und Herzen

„Muster anfordern“ und „Angebot anfordern“ stehen auf Desktop rechts untereinander, auch bei geöffnetem Filter. Beschriftungen fett. Das Artikelherz sitzt oben rechts im weißen Artikelkasten und darf die CTAs nicht überdecken.

Bei sehr schmalen Karten erlauben bestehende Containerregeln andere Zeilenumbrüche. Priorität: alle Buttons lesbar, bedienbar und vollständig sichtbar; keine starre Desktop-Anordnung auf Kosten von Überlagerungen erzwingen.

Alle drei aktuellen Bereiche: Muster und Angebot gleichwertig Magenta mit weißer Schrift; Hover dunkleres Magenta. Bereits hinzugefügte Artikel behalten weißen Text und erhalten eine grüne Statuskontur. Schlichte marineblaue Galerie-Pfeile ohne Kreisrahmen. Rechte Listenicons dunkelblau/weiß, aktive Muster-/Angebotsicons grün/weiß; Artikelzahlen magenta. Der Maßschalter folgt der November-Vorlage, kompakte Maßeinheit mit Lineal-Icon statt Einheitentext.

## 5. Zustandsmodell: Filter, Listen und Aufklappbereiche

### 5.1 Zustandsmatrix

| Aktion / Zustand | Erwartetes Ergebnis |
|---|---|
| Seite regulär öffnen | Kompakter Filter und volle Listen gemäß vorhandener Initialisierung; kein Rechnermodal |
| Filter öffnen | Breiter Filter sichtbar; volle rechte Kacheln versteckt; schmale Listenleiste sichtbar |
| Filterwert wählen | Auswahl und Ergebniszahl aktualisieren; grüner Punkt an der betroffenen Filtergruppe |
| Filter einklappen | Kompakte Iconleiste; volle Listen mit unverändertem Inhalt zurück |
| Geschlossenen Artikelbereich bei offenem Filter öffnen | Filter zuerst einklappen, Bereich öffnen, zugehörige Zeile sinnvoll ins Blickfeld bringen |
| Muster-/Angebotsbutton oder Artikelherz bei offenem Filter betätigen | Bestehender Ablauf klappt Filter ein; Eintrag bleibt mit konkreter Farbe zugeordnet |
| Schmale Listenleiste anklicken | Filter einklappen und passende Kachel zeigen/fokussieren; keine zweite unabhängige Liste erzeugen |
| Anderen Bereich desselben Artikels öffnen | Innerhalb dieses Artikels den bisherigen Bereich durch den neuen ersetzen |
| Bereich wieder schließen | Detailinhalt ausblenden, Zustand/ARIA und bei VCG Zeiger aktualisieren |

Die zentrale Variable state.filterCollapsed bedeutet true = Filter eingeklappt. Nicht mit aria-expanded am Filterbutton verwechseln: dort ist der Wert entgegengesetzt.

Bei VCG heißt der Setter setFilterCollapsed, bei BP setCollapsed. Beide werden durch catalog-xd.js und die aktuellen Ergänzungen dekoriert. Im BP-Code nicht versehentlich den VCG-Setter aufrufen.

state.expanded ist je Artikel indiziert. Das ist kein seitenweit exklusives Akkordeon: Mehrere verschiedene Artikel können gleichzeitig einen offenen Bereich haben. Ohne Auftrag nicht auf „nur ein Artikel offen“ umstellen.

### 5.2 Filterdarstellung

Aktive Werte im Filter und grüne Punkte an der kompakten Gruppenleiste erhalten. Bei BP keine entfernbaren Chips mit X oberhalb der Varianten ergänzen. „Filter zurücksetzen“ steht oben rechts im geöffneten weißen Filterkasten, dünn und magenta.

BP-Werte sind klickbare Auswahlbuttons. Bei mehr als acht Werten eines Felds erscheinen „weitere Größen laden“ bzw. „weniger Größen anzeigen“. Eine bereits gewählte Größe muss auch in der verkürzten Ansicht sichtbar bleiben.

VCG V14 stellt Durchmesser und Konizität in vier Spalten, Volumenbereiche in zwei Spalten dar. Zunächst höchstens drei Reihen (12 bzw. 6 vorhandene Werte); nur bei zusätzlichen Werten folgt „weitere Größen laden“, danach „weniger Größen anzeigen“. Aktive Werte außerhalb des ersten Ausschnitts bleiben sichtbar. Aktuell haben nur die 17 Durchmesser mehr als drei Reihen; die fünf Volumenbereiche und sechs sichtbaren Konizitäten benötigen keinen Ladebutton. Keine Platzhalterwerte aus der Grafik übernehmen. Die Filter laufen weiterhin in voller natürlicher Höhe ohne inneren Scrollbalken. Umsetzung in `vcg-current.js` mit der erhaltenen Stilbasis `v13-journey.css`, nicht in V12/BP/ST rückportiert.

VCG filtert unter anderem Farben, Nachhaltigkeitskategorie, Verfahren, Durchmesser, Volumen und Konizität. Der bestehende Startzustand ist Volumen 0,5–0,99 l, Verfahren Tiefgezogen und ton/grau als Vorschau ohne aktiven Farbfilter. Andere Seriengrößen können getrennt unter „Weitere Artikel der Serie“ erscheinen. Dies nicht mit ungefilterten Haupttreffern verwechseln.

BP startet ohne diese VCG-Volumenvorauswahl. Ergebniszahl „x von 20 Artikeln“ und die vorhandene Filterlogik erhalten; keine VCG-Startfilter auf BP übertragen.

### 5.3 Angebote, Muster und Merkliste

Alle acht aktuellen PDPs nutzen `selection-current.js` für dieselben Listen. Die Vorgänger behalten ihre bisherige Runtime (`v13-selection.js` bzw. `v3.js`). Ein Eintrag bezieht sich auf Artikel plus konkrete Farbvariante, nicht nur auf den Artikelnamen. Derselbe Artikel darf deshalb mit unterschiedlichen Farben vorkommen; identische Einträge nicht duplizieren.

Zu erhalten sind: Hinzufügen, Entfernen, Übernahme aus der Merkliste in Muster/Angebote, jeweilige Zähler und die bisherige Anfragezusammenfassung. VCG-Variantenherzen müssen genau die angeklickte Farbvariante speichern. Ein anderes Variantenherz darf nicht die aktuell im Hero ausgewählte Farbe übernehmen.

Die schmale Leiste zeigt Angebote, Muster, Merkliste, Kontakt und vorhandene Artikelzähler. Sie ist ein Zugang zu denselben Kacheln. Desktop: eigene 44-px-Spalte rechts neben den Varianten, gleicher --xd-gap wie links; oberer Rand bündig mit dem Anfang der SKU-Spalte; bis zum letzten SKU sticky bei 20 px. Nie in den Hero oder unter den letzten SKU wandern. Mobil unten rechts, am letzten SKU nach oben begrenzt und außerhalb des SKU-Bereichs verborgen.

### 5.4 Gemeinsame aktuelle Inline-Anfrage

Aktuelle Versionen: VCG V14, BP V7, ST V2, MAO V3, MUK/MHB V3, SH/STG V2. Sie laden `selection-current.js` statt `v3.js`/`v13-selection.js`, `request-current.js` statt `inline-request.js`/`v13-request.js` und zuletzt `favorites-current.js` mit `selection-current.css`. Grundlage ist die geprüfte VCG-V13-Logik. Die Archive behalten alle bisherigen Module. Gemeinsame Codeänderungen künftig in diesen Modulen vornehmen, damit die Grundfunktionen über alle Produktgruppen einheitlich bleiben.

`#inline-request` und `#inline-favorites` liegen dauerhaft vor der SKU-Liste in `.results-column`, außerhalb des austauschbaren Ergebnis-DOM. Beide Ansichten schließen einander. Formular: Schritt 1 mit Anfragearten, eigenen Arten/Mengen je Artikel/Farbe und anschließend Kontaktdaten; Schritt 2 mit Firma/Adresse/VAT/Nachricht. Pflichtfelder, Trim-Validierung, Fortschritt 0–50–100 %, cm/inch und vorhandene responsive Mengenzeilen bleiben erhalten. Kein Backend/Versand.

Checkout übernimmt die Vereinigung der aktuell vorgemerkten Muster-/Angebotsvarianten. Ein Schlüssel ist Artikel-ID plus Variantenindex; gleiche Varianten erscheinen nur einmal, mit beiden Arten, falls beide Listen sie enthalten. `productById` kann bei MAO auch die vorhandenen Katalog-Zubehörartikel auflösen. Die Zubehördialoge von MAO, MUK und Hängern übernehmen die konkreten Farben auch für zusätzliche Katalogartikel. Neue Artikel bekommen ausschließlich ihre eigenen vorgemerkten Arten; globale Anfrageart-Schalter wirken bei ausdrücklicher Bedienung auf alle Artikel, Zeilen-Schalter erlauben getrennte Auswahl. Je Artikel mindestens eine Art; sichtbare/erforderliche Mengen nur für gewählte Arten.

`teku:selection-change` aktualisiert bereits angelegte Anfrageentwürfe auch im geschlossenen Zustand beim Hinzufügen/Entfernen. Mengen, Kontakte und Adressen bleiben erhalten; Änderungen auf Schritt 2 führen ohne Verlust des Entwurfs nach Schritt 1. X/Abbrechen verbergen mit Datenerhalt. Erneuter Checkout ergänzt den Entwurf; eine ausdrücklich erneut angeforderte Art wird ergänzt. Außenklick/Escape schließen das Formular nicht. Der Dummy-Abschluss entfernt nur die tatsächlich abgeschlossenen Arten/Schlüssel aus Muster-/Angebotslisten, lässt die Merkliste und übrige Vormerkungen bestehen und erlaubt weitere Anfragen.

Die vorherigen Mengenobergrenzen bleiben erhalten: VCG maximal zehn Muster/10000000 Angebotsstücke; übrige PDPs behalten ihre bisherige Validierung ohne neue Obergrenze. Ganzzahl mindestens eins. Kein bereichsübergreifender Warenkorb oder dauerhaft gespeicherte Anfrage.

### 5.5 Gemeinsame große Merkliste

„Merkliste aufrufen“ und das Header-Herz öffnen die große Karte am Formularplatz, mit Originalfoto, Artikel/Farbe, Entfernen und eigenen Muster-/Angebotsaktionen. X/Abbrechen schließen; drei Footerbuttons sind einheitlich 38 px hoch. Kein JSON-Export.

Nur validierte Artikel-/Variantenschlüssel werden lokal gespeichert, pro Produktbereich (`teku-<serie>-favorites`); VCG behält zur Kontinuität `teku-vcg-v13-favorites`. Nach Reload werden Fotos und Namen aus vorhandenen Daten rekonstruiert. Keine Kontakt-/Adressdaten im Browser-Storage, kein Backend und keine globale Merkliste über alle Produktgruppen. Bei deaktiviertem Storage funktioniert die Sitzung weiter. `TEKUSelectionLists` bietet `addVariants`, `hasVariant`, `entries` und `complete` sowie das Änderungsereignis mit Variantensnapshots.

## 6. Rundtöpfe V14: fachliche Basis aus V12/V13

### 6.1 Daten und Artikelzeile

data.js enthält 14 VCG-Artikel. Hauptwerte diameter und height sind cm, volume ist Liter. Die Rohdaten nicht auf die gerundeten Beispielzahlen einer XD-Grafik reduzieren.

VCG V14 übernimmt die Vergrößerung der SKU-Fotos auf eine 82 × 94 px Bildfläche (vorher je nach Breite 44/52 px breit), mit angepasster Bildspalte und weiterhin unveränderten Originalfotos. Serienkopf und Anfragebutton-Größen bleiben erhalten. Ab 701 px breiter Artikelkarte stehen die Anfragen rechts untereinander; schmalere Karten nutzen die bestehenden Umbrüche.

latest.js erzeugt die aktuelle Grundstruktur der Zeile und technische Inhalte. v8.js ergänzt Variantenkacheln, Zeiger, neue Navigation und Listenleiste. Eine Änderung nur im ursprünglichen renderRow in app.js kann durch spätere Überschreibungen unsichtbar bleiben.

### 6.1a Maßeinheit ab V11

`measurements.js`/`.css` laden nur auf der aktuellen Rundtopfseite, zuletzt nach den bestehenden Adaptern. Erste Filtergruppe „Maßeinheit“, cm-/inch-Pillenschalter (mm in V11 ist durch den neuen Auftrag überholt) nach Nutzerscreenshot `image(20261110-101321).png` vom 10.11.2026 (visuell abgeleitet), magenta aktiv aus bestehender TEKU-CSS-Variable. Kompakte Filterleiste erhält einen Zugang mit aktueller Einheit. V12 verkleinert ausschließlich den eigentlichen Schalter um 15 %: Außenmaß 110,5 × 25,5 px statt 130 × 30 px, proportional kleinere Beschriftung/Polsterung. Start ist cm; diese Anzeigepräferenz bleibt beim Filterreset bestehen und wird nicht dauerhaft gespeichert.

Längen bleiben metrisch in cm, für inch ÷ 2,54. Volumen aus Litern: metrisch l, bei inch ÷ 0,016387064 → in³. Beispiel VCG 11: 11 cm / 8,6 cm / 0,53 l bzw. 4,33 inch / 3,39 inch / 32,34 in³. Höchstens zwei Nachkommastellen, ohne die Rohdaten zu verändern oder gerundete Anzeigen erneut umzurechnen. Kein Wechsel zu US-/UK-Gallonen oder Fluid Ounces. Am 10.11.2026 anhand NIST Handbook 44 (2025), Appendix C bestätigt: https://www.nist.gov/document/2025-nist-handbook-44-appx-c. in³ heißt Kubikzoll / cubic inch und ist eine Volumeneinheit; die bestehende Umrechnung bleibt korrekt.

Kurzmaße mit Icons, aktiver technischer Reiter „Maße“, vorhandene Hero-Produktinfo sowie Durchmesser-/Volumenfilter werden umgestellt. Filter verwenden weiterhin originale cm-Werte und Range-IDs; Ergebniszuordnung bleibt gleich. Verpackungszahlen, Konizität und der eigenständige Stellflächenrechner bleiben fachlich unverändert. Dieser rechnet weiterhin mit seinen eigenen ausdrücklich beschrifteten Einheiten.

Die Umschaltung aktualisiert gebundene Werte im bestehenden DOM statt Artikel neu zu rendern; offene Reiter, gespeicherte Farbvarianten und Tray-Scrollposition bleiben erhalten. Dekorierte `renderProducts`, `renderFilters` und `showHeroInfo` binden später erzeugte Inhalte wieder ein. Keine Dokument-Subtree-Beobachtung; ein kleiner Observer reagiert nur auf `html[lang]`.

Einheitenwahl ist in jeder Dokumentsprache zugänglich und wird nicht an DE/EN gebunden. Zahlenformat via `Intl.NumberFormat` mit `html.lang`. Das ist keine vollständige Übersetzung des bestehenden deutschen Dummys; dessen Sprachauswahl bleibt unverändert.

### 6.1b Maßeinheit bei BP V7 und ST V2

`rectangular-measurements.js` ergänzt als letzter Adapter den cm/inch-Schalter für BP/ST; `measurements.css` und die Klasse `rounds-units` verwenden exakt dieselbe Schaltergestaltung wie VCG. Keine nachträgliche Änderung archivierter Seiten. Erste Filtergruppe „Maßeinheit“ und kompakter Zugang mit aktueller Einheit bleiben nach Filter-Re-Render erhalten. Seit 20.11.2026 ist der kompakte Zugang ein echtes `<img>` mit gegen die Skript-URL aufgelöster absoluter Asset-URL; keine relativen Bildpfade in CSS-Variablen. Die Einheitenadapter aktualisieren die zugängliche Beschriftung, ohne den Bildknoten durch Einheitentext zu ersetzen. `design-review.js` sorgt in allen sechs aktuellen Bereichen für den Bildknoten und den einfarbigen Farbfächer `assets/filter-color-mono.svg`; das alte bunte Asset bleibt für Archive erhalten. Start cm; Reset löscht die Einheitenpräferenz nicht, Reload setzt sie zurück.

Außenmaße A/B/C, technische Maßtabellen, Maßfilter und ausgewählte Hero-Informationen wechseln cm ↔ inch mit Faktor 2,54. Bei BP gehören Plug- und Zellmaße einschließlich „quadratisch“/„Durchmesser“ dazu. Zellvolumen: ml ↔ in³, Faktor 16,387064 ml je in³. Pflanzen-/Topf-/CC-/Verpackungsstückzahlen und explizite Pflanzen-pro-m²-Werte bleiben unverändert. Die getrennten Rechner behalten ihre eigenen beschrifteten Einheiten und metrischen Originalvorbelegungen. BP-Skizzen mit fest eingezeichnetem „cm“ wechseln bei inch auf `bp/assets/plug-inch.svg` und `cell-inch.svg`; diese Kopien verändern ausschließlich die Einheitenbeschriftung, nicht die ursprüngliche Zeichnungsgeometrie oder die Original-SVGs.

Der Adapter bindet Originalwerte an konkrete DOM-Knoten und aktualisiert beim Umschalten ausschließlich deren Text/Einheiten/zugängliche Beschriftungen. Keine Artikel-Re-Renders beim Umschalten: Anfrageentwurf und vorhandene Carousel-Knoten/-Position bleiben erhalten. Filterbuttons behalten ihre originalen `data-bp-value`-Werte; Rundungsanzeigen werden nie zurückgerechnet. Höchstens zwei Nachkommastellen, localeabhängig über `html.lang`; verfügbar unabhängig von der Dokumentsprache. Keine vollständige Übersetzung zugesagt. `renderProducts`, `renderFilters` und `updateGallery` sind dekoriert; BP schreibt seine gewählten Hero-Infos nach `updateGallery`, weshalb der Adapter diese zusätzlich nach dem Produktklick bindet.

### 6.2 Variantenkacheln und Umweltzeichen

Jede Kachel zeigt Kategorie, konkreten Farbnamen, zugehöriges Originalfoto, eigenes Merklistenherz und nur die für diese konkrete Variante belegten Logos.

Reihenfolge: ton/grau, taupe/grau, weiß/grau; danach weitere Circular360-Farben und Baseline. Nur tatsächlich in p.variants vorhandene Varianten anzeigen. Nicht jedes globale Filterswatch ist eine verfügbare Ausführung jedes Artikels.

certificates.js enthält die Zuordnung Artikelname → Farbname → Zertifikate aus den einzelnen Variantenblöcken der Originalquelle. Nicht durch die Regel „alles Circular360 hat immer Siegel X“ ersetzen. Keine zusätzlichen Zertifizierungen oder Recyclinganteile erfinden.

Originalgrafiken:
- assets/logo-blauer-engel-de.png
- assets/logo-cyclos-htp-de.png

Die Dateien enden auf .png, enthalten laut Quellserver jedoch WebP. Nicht allein wegen der Endung als kaputt behandeln. Blauer Engel enthält seine URL im Originalbild. cyclos enthält bereits „100 % recyclingfähig“; die zusätzliche sichtbare Textzeile wurde ausdrücklich entfernt. Zugängliche Alternativtexte bleiben.

V14 ordnet Bild, Kategorie/Farbname und Siegel in regulären Rasterzeilen an ohne negative Außenabstände an. Basis: mindestens 158 px hohe Kacheln, 14 px vertikale Polsterung, zwei Spalten ab mehr als 650 px verfügbarem Detailbereich; darunter eine Spalte. Die vollständigen Original-Siegel einschließlich der Blauer-Engel-URL bleiben erhalten. Siegelbilder bis 126 px breit; cyclos wird wegen unterschiedlicher transparenter Quellränder auf 92 % Breite und um 9 % nach oben versetzt, sodass die sichtbaren runden Zeichen annähernd gleich groß und auf gleicher Höhe stehen. Die gesamte Kachel wählt die konkrete Variante; Siegel-Link und eigenes Merklistenherz bleiben separat bedienbar. V12 und die ursprünglichen `v8.js/css` bleiben unverändert.

Farbfilter oder Variantenwahl verwenden vorhandene Farbfotos. Boden-/Randdetails nicht künstlich umfarben. Fehlende Farbfotos nicht durch erfundene Assets ersetzen.

### 6.3 Technische Daten

Unterbereiche: Maße, Verpackungsdaten, Stellflächenrechner.

Die technische VCG-Ansicht zeigt den Topf und einen Kreis mit Multilochprofilboden IV als eine Bilddatei. Die magentafarben eingefasste Nummer 1 liegt am Kreis und in der Beschriftung. Die aktuellen WebP-Kompositionen stammen aus Originalfotos (reproduzierbar mit `scripts/build-vcg-composites.cjs` und sharp). Die ganze Bildfläche öffnet die konkrete SKU in der Produktansicht. Die Beschriftung öffnet direkt die Bodenkonstruktion. Das Modal bietet zusätzlich die Randansicht und erklärt beide Details. Referenz-Details stammen aus Circular ton/grau.

Die Maßtabelle verwendet „Pflanztopfbreite“, „Pflanztopfhöhe“ und „Pflanztopfvolumen“. Die Einheit steht an der Benennung und wechselt mit dem vorhandenen Schalter. Verpackungsdaten stehen in vier ausgeschriebenen Zeilen. Die Kurzmaße in der SKU-Zeile haben keine senkrechten Trennlinien.

Vorhandene D/K-Hinweise und „PATENT PENDING“ bei VCG 12 D bleiben artikelbezogen. Das obere Karussell zeigt auf Serienebene den festen Topf in Circular ton/grau, den Boden und den Rand.

### 6.4 Passende Trays

Nur p.trays des ausgewählten Artikels verwenden. Die Kacheln öffnen die bisherige zugehörige Produktansicht. Keine neue Kompatibilität behaupten.

Die aktuelle Navigation hat schlichte blaue SVG-Winkel ohne Kreisrahmen links und rechts neben den Produkten und einen dünnen Balken darunter. Desktop maximal fünf vollständige Produkte nebeneinander; responsive vier/drei/zwei/eines, bei weniger Zuordnungen entsprechend weniger. Ausschließlich vorhandene `p.trays` anzeigen.

Jeder Pfeilklick verschiebt genau um eine Kachelbreite einschließlich Abstand. Schnelle Klicks zählen ihre Zielpositionen weiter, ohne Schritte durch eine laufende Animation zu verlieren. Anfang: links deaktiviert; Ende: rechts deaktiviert; bei vollständig sichtbaren Produkten beide deaktiviert. Pfeiltasten und horizontales Wischen aktualisieren denselben Zustand. `ResizeObserver` erhalten und beim Re-Render aufräumen.

Der dunkelblaue Balken beginnt immer links und füllt sich, statt als Griff weiterzuwandern. Füllstand = (Index des ersten sichtbaren Produkts + Anzahl sichtbarer Produkte) / Anzahl aller zugeordneten Produkte. Beispiel zehn Produkte, fünf sichtbar: 50 %, nach einem Schritt 60 %, am Ende 100 %. Bei einem Produkt 100 % und beide Pfeile deaktiviert; keine Produkte ergeben keine künstliche Navigation. BP-Aushebeplatten behalten ihre bisherige Navigation.


## 7. Anzuchtpaletten BP V7: Fachbegriffe und Datenzuordnung

bp/data.js enthält 20 Originalartikel. Außenmaße, Zellen und Plugs sind unterschiedliche Datenbereiche. Ein Plug ist der Jungpflanzen-/Substratballen, nicht das Loch der Palette. Größere Plug-Höhe gegenüber Zellenmaßen nicht als vermeintlichen Datenfehler „korrigieren“.

| Datenkey | Sichtbare Bezeichnung | Einheit / Bedeutung |
|---|---|---|
| length | Länge Anzuchtpalette in cm | Außenmaß; Skizze A |
| width | Breite Anzuchtpalette in cm | Außenmaß; Skizze B |
| height | Höhe Anzuchtpalette in cm | Außenmaß; Skizze C |
| plugD | Plug-Breite | cm; D nicht mehr in Feldbezeichnung |
| plugE | Plug-Höhe | cm; E nicht mehr in Feldbezeichnung |
| cellA | Zellmaß A | cm; A ausdrücklich beibehalten |
| cellB | Zellmaß B | cm; B ausdrücklich beibehalten |
| volume | Volumen je Zelle | ml, nicht Liter und nicht Gesamtvolumen |
| plants | Pflanzen pro Tray | Anzahl je Anzuchtpalette; bestehende Beschriftung |
| density | Pflanzen pro m² | Originalwert; nicht ungefragt neu berechnen |
| ccTrays | Trays pro CC-Lage | Anzahl auf einer Ablageebene |
| ccPlants | Pflanzen pro CC-Lage | Pflanzen auf einer Ablageebene |
| floor | Bodenansicht | Artikelspezifischer Bildpfad, falls vorhanden |
| fitting | Zugeordnete Aushebeplatte(n) | Nur tatsächliche Zuordnung |

Die Datenkeys bleiben erhalten; eine Textänderung ist kein Auftrag zur Umbenennung aller Datenfelder. Skizzen können weiterhin technische Buchstaben zeigen. Keine globale Ersetzung von D/E/A/B in Artikelnamen oder Produktdaten durchführen.

In der kompakten Zeile gemeinsame Angabe „Anzuchtpalette · cm“ oberhalb der drei Werte Länge/Breite/Höhe. Dort nicht dreimal den langen Palettentext in schmale Spalten quetschen. In der geöffneten Maßtabelle vollständig ausschreiben.

Runde/quadratische Zellmaße lesbar als „Durchmesser“/„quadratisch“ kennzeichnen. Keine unlesbaren Kästchen stehen lassen. „Zellmaß A/B“ wurde bewusst nicht in Zellbreite/-höhe umbenannt.

### 7.1 Filterreihenfolge

1. Abmessungen Anzuchtpalette.
2. Pflanzen pro Tray.
3. Zellvolumen.
4. Plug-Größe: Plug-Breite, Plug-Höhe.
5. Anzuchtzelle: Zellmaß A/B.
6. CC-Lage / Transport.
7. Pflanzen pro m².
8. Nachhaltigkeitskategorie.

Maßtabelle gemäß empfohlener Position der Vertriebsumfrage: Länge/Breite/Höhe der Anzuchtpalette, Volumen je Zelle, Plug-Breite, Pflanzen pro Tray, Plug-Höhe, Zellmaß A, Zellmaß B, Pflanzen pro m², Trays pro CC-Lage, Pflanzen pro CC-Lage.

### 7.2 CC-Wagen und CC-Lage erklären

Hinter beiden CC-Werten kleine, verständlich benannte Info-Schaltfläche; Tabelle und vorhandene Filterhilfe berücksichtigen.

Erklärung: Ein CC-Wagen bzw. CC-Container ist ein im Gartenbau üblicher Transportwagen für Pflanzen. Eine CC-Lage ist eine einzelne Ablageebene dieses Wagens. „Trays pro CC-Lage“ bezeichnet die Anzahl der Paletten auf einer Ebene; „Pflanzen pro CC-Lage“ deren Pflanzenzahl.

Aktuell gibt es einen erklärenden Dialog und eine Titelhilfe. Keine Maße, Traglasten, Ebenenzahlen oder Stapelkapazitäten des Wagens ergänzen, wenn dafür keine konkrete Quelle vorliegt.

### 7.3 Aushebeplatten, Bodenbilder und Fehlwerte

„Aushebeplatte“ beibehalten. Die Platte drückt Jungpflanzen von unten aus den Zellen. Dies ist keine Palette zum Transportieren und kein pauschal „passender Topf“.

Ohne Zuordnung Button deaktiviert mit „nicht hinterlegt“ statt leerem Aufklappbereich. Aktuelle Daten enthalten höchstens eine Aushebeplatte je BP-Artikel. Die Navigation für mehrere ist vorbereitet, aber mit den aktuellen Daten nicht als Mehrproduktfall sichtbar.

Bekannte Fehlwerte:
- BP 3153-2,6/126 T: kein Zellvolumen.
- BP 3153/35 T und BP 3153/18: keine Plug-Maße D/E.

Diese bleiben fehlend. Nicht null als 0 ml/cm oder als „passt für alle“ ausgeben. Fehlende Werte nicht aus ähnlich benannten Artikeln übernehmen. Die Stellflächenberechnung benötigt Außenlänge/-breite, nicht das fehlende Zellvolumen.

## 8. Stellflächenrechner: zwei Geometrien, eine Bedienlogik

### 8.1 Gemeinsame Bedienung

Technische Daten → Reiter „Stellflächenrechner“ → CTA „Stellflächenrechner öffnen“ → Modal.

Weder beim Seitenladen noch beim bloßen Anwählen des Reiters automatisch öffnen. Ein optionaler Review-Link darf höchstens den CTA sichtbar machen. Dialog per Schließen, Escape und bestehendem Hintergrundklick schließen; Fokus sinnvoll zum Auslöser zurückgeben und Hintergrundscrollen wieder freigeben.

Produktwerte werden vom geklickten Artikel vorbelegt. Änderungen an eigenen Maßen gelten nur für diese Berechnung; kein Überschreiben der Produktdaten oder der Filter.

Flächeneinheiten: m, cm, ft, in. Einheitenwechsel soll dieselbe physische Fläche beibehalten. Dezimalkomma und -punkt verarbeiten, leere/ungültige/negative Eingaben verständlich ablehnen. Reset stellt die Ausgangsmaße und Standardeinstellungen wieder her. Optionalen Abstand und Zuordnungswerte nicht versehentlich aus einem anderen Artikel übernehmen.

Desktop kompakt in Spalten. Nicht pauschal den ganzen Rechner verkleinern: ausreichend lesbare Werte, kurze Längen-/Breitenfelder. Zielprüfung 1280 × 720 ohne inneres Scrollen. Auf kleinen Geräten vorhandenen Wechsel Eingaben/Ergebnisse benutzen; kein erzwungener Desktopdialog.

### 8.2 Rundtöpfe

engine.js und component.js berechnen ganze runde Töpfe im Viereck- und Dreieckverband. Beim Dreieckverband beide Ausrichtungen der Fläche vergleichen.

VCG V12 zeigt „Gewählter Artikel“ mit dem Ausgangsartikel. „Weitere Varianten“ öffnet eine Auswahl aller 14 VCG-Datensätze unabhängig von den aktiven Filtern. Der Durchmesser ist schreibgeschützt und kommt aus dem ausgewählten Datensatz. Bei Artikelwechsel bleiben Flächenmaße, Abstand, Einheiten und Anordnung erhalten. Zurücksetzen stellt den Artikel vom Öffnen und die Standardeingaben wieder her. Die bisherigen Katalogdurchmesser gelten als vorläufige Werte bis zur Freigabe der exakten Außendurchmesser. MAO und MUK verwenden den Rundrechner weiterhin mit frei änderbarem Durchmesser.

**Abstandskonvention der vorhandenen Formel:** Topfteilung = Durchmesser + Abstand; am Rand wird entsprechend der Vorlage ein halber Abstand reserviert. Bei 0 Abstand dürfen Außenkreise den Rand berühren. Nicht heimlich an die Rechteckkonvention angleichen.

Kontrollwerte bei 1 × 1 m und 0 Abstand:
- 11 cm Durchmesser: 81 im Viereckverband, 85 im Dreieckverband.
- 12 cm Durchmesser: 64 im Viereckverband, 68 im Dreieckverband.

Die Darstellung ist ein Vergleich regelmäßiger Anordnungen, kein Nachweis maximaler Kreispackung. Details und ursprüngliche Formelgrenzen stehen in docs/calculator-v7.md.

### 8.3 Anzuchtpaletten und rechteckige ST-Trays

Wie bei VCG startet der Rechner unter „Gewählter Artikel“ mit dem Ausgangsartikel. „Weitere Varianten“ zeigt alle 20 BP- bzw. 30 ST-Artikel des jeweiligen Sortiments unabhängig von aktiven Filtern. Länge und Breite sind schreibgeschützt. Beim Artikelwechsel wird auch die Topf- bzw. Pflanzenzahl je Artikel aus dem Datensatz vorbelegt. Stellfläche, Einheit und Abstand bleiben erhalten. Zurücksetzen stellt den Ausgangsartikel und die Standardwerte wieder her.

rectangular-engine.js und rectangular-component.js verwenden die rechteckige Außen-Grundfläche. Je einheitlicher Ausrichtung:

    Anzahl längs = floor((Flächenlänge + Abstand) / (Produktlänge + Abstand))
    Anzahl quer = floor((Flächenbreite + Abstand) / (Produktbreite + Abstand))
    Gesamtzahl = Anzahl längs × Anzahl quer

Zusätzlich Produktlänge/-breite vertauschen und das bessere Ergebnis vorauswählen. Abstand liegt nur zwischen benachbarten Produkten, nicht zusätzlich am Flächenrand. Kein Mischen beider Ausrichtungen, keine Stapelung, Wege oder sonstige Packoptimierung behaupten.

Pflanzenzahl = Palettenzahl × Pflanzen je Palette, falls der Wert vorhanden ist. Fehlende Pflanzenzahl nicht mit 0 oder einem frei erfundenen Standard ersetzen. Anzeige beider Ausrichtungen, Zeichnung und Ergebnis müssen dieselbe Auswahl darstellen.

Kontrollwerte für BP 2850-2,5 D/104 T:
- Produkt 50 × 28 cm, 104 Pflanzen/Palette.
- Fläche 100 × 100 cm, Abstand 0: 6 Paletten / 624 Pflanzen.
- Fläche 56 × 50 cm, Abstand 0: längs 1, gedreht 2; beste Ausgabe 2 / 208 Pflanzen.
- Fläche 50 × 28 cm, Abstand 0: längs genau 1.
- Zwei Produkte à 50 cm mit 1 cm Zwischenraum passen längs auf 101 cm, nicht auf 100 cm.

Die Komponente unterstützt `product-kind="Trays"` und optional `content-label="Töpfe"`. ST übergibt Außenmaße und `pots`; Ergebnis, Eingabe und Methodentext nennen Töpfe. BP behält standardmäßig Pflanzen. Beide verwenden denselben unveränderten Rechteck-Rechenkern; es gibt keine automatische CC-Wagenplanung.

### 8.4 Animation beim Wechsel

Nur neue aktuelle Seiten laden `space-calculator/diagram-motion.js` vor den Komponenten. Expliziter Wechsel: 1000 ms SVG-Transformationen mit Web Animations, zusätzliche/entfallende Produkte blenden ein/aus. Laufende Animationen werden bei schneller Gegenwahl an ihrer aktuellen Position übernommen. `prefers-reduced-motion: reduce` schaltet direkt um. Kein dauernder JavaScript-Frame-Loop; Darstellung bleibt auf bestehende Ausschnittsgrenzen begrenzt. Geometrie/Ergebnisse unverändert. BP behält rechteckige Paletten und animiert die beiden Ausrichtungen.

### 8.5 Komponentenabhängigkeiten

Rechteckkomponente benötigt die gemeinsamen Hilfen aus engine.js und die Styles aus component.js. Danach rectangular-engine.js und rectangular-component.js laden; integration.js zuletzt. component.js exportiert die Styles über TEKUSpaceCalculatorStyles.

Berechnungslogik bleibt getrennt vom DOM/Seitenadapter. Ein Fix am Rundtopfrechner darf die Rechteckrechnung nicht ersetzen oder umgekehrt. Gemeinsame Modal-/Styleänderungen an beiden Bereichen prüfen.

## 9. Quellen, Bilder und fachliche Grenzen

| Quelle | Verwendung |
|---|---|
| https://www.poeppelmann.com/de/teku/produkte/vcg-rundtoepfe-und-container-5- | Ursprüngliche VCG-Daten und Varianten-/Zertifikatsbezug |
| https://www.poeppelmann.com/de/teku/produkte/bp-jungpflanzen-und-baumschulpaletten | BP-Artikel, technische Werte, Bodenbilder und Aushebeplatten |
| https://container-centralen.com/cc-container/ | Einordnung des CC-Containers; konkrete BP-Kapazitäten stammen aus Produktdaten |
| https://www.poeppelmann.com/de/teku/produkte/st-transport-und-kulturtrays | ST-Originaldaten, 13.11.2026; Feldzuordnung und Assets in st/SOURCE.md |
| docs/sources-2026-10-22.md | Frühere Quellenprüfung, BP-Quellfelder und Abhängigkeiten |
| docs/round-pots-v8.md | Entscheidungen und Korrekturen zu V8/BP |
| docs/calculator-v7.md | Rundtopfformeln, Herkunft und Integrationshinweise |
| docs/calculator-rectangular.md | Rechteckformel, Schnittstelle und ausgeführte Prüfungen |

Diese Links sind Quellenanker, keine Behauptung eines erneuten Abrufs bei jedem Auftrag. Für neue oder zeitabhängige Produktfakten aktuelle Quellen prüfen und Datum nennen. Die Zahl 14/20/30 beschreibt den Dummy-Datenbestand, nicht die garantierte aktuelle Größe des Produktivsortiments.

Vorlagen aus früheren Chats sind nicht automatisch im neuen Chat verfügbar. Dateinamen in älteren Dokumenten ersetzen keine tatsächliche Bilddatei. Für pixelgenaue neue Änderungen die relevante Grafik verfügbar machen; ansonsten eine Abweichung kenntlich machen. Keine nicht vorhandene XD-Datei oder ein Pöppelmann-Backend behaupten.

### 9.1 ST V2: eigener Tray-Datenbestand

`st/source-data.json` enthält den bereinigten öffentlichen Produktextrakt vom 13.11.2026, ohne Seitenkonfiguration oder Zugangsschlüssel. 30 ST-Artikel, je eine Variante Circular grau / Circular360 mit originaler Bestellnummer und artikelbezogenen Zertifikaten; 372 passende Topfzuordnungen. Alle 69 genutzten Originalassets liegen lokal, mit Herkunft und SHA-256 in `st/asset-manifest.json`. `st/SOURCE.md` dokumentiert die Feldnummern, Datenlücken und Bildverwendung.

Filterreihenfolge gemäß Vertriebsumfrage: Abmessungen Tray, Töpfe pro Tray, CC-Lage / Transport, Farbe, Nachhaltigkeitskategorie. Die Maßtabelle zeigt „A · Länge Tray in cm“, „B · Breite Tray in cm“, „C · Höhe Tray in cm“, „Pflanztöpfe pro Tray“, „Trays pro CC-Lage“ und „Pflanztöpfe pro CC-Lage“ in dieser Reihenfolge. Äußere Maße tragen die Einheit an der Benennung; cm/inch wechselt weiterhin im bestehenden Adapter. ST 2840/8-13 hat im öffentlichen Datensatz keinen belegten Wert für Pflanztöpfe pro CC-Lage. Das Feld zeigt „Keine Angabe“. Die Verpackungstabelle führt „Trays unterverpackt auf Palette“. Längere Filterlisten bieten „weitere Größen laden“. Einzige Quellfarbe/-kategorie nicht künstlich erweitern.

„Passende Töpfe“ verwendet ausschließlich `p.fitting` des gewählten ST-Artikels; maximal fünf nebeneinander, seitliche blaue Winkel, exakt ein Produkt pro Klick, Füllbalken ab links, Anfang/Ende deaktiviert. Ein Produkt: voller Balken, beide Pfeile aus. Original-Produktlinks öffnen sich in neuem Tab. Hero/Zoom nutzen das jeweilige Quellfoto. Seit 03.12.2026 verwenden die technischen Daten je Artikel eine gemeinsame Bilddatei aus dem vorhandenen Originalfoto und dem kreisförmigen Bodendetail aus Gretas gelieferter ST-Vorlage (`image(20261203-120514).png`). Die neue Bodendarstellung ersetzt dort die bisherige Stabilitätsillustration. Sie bleibt als Serienillustration bezeichnet und ist kein artikelgenaues ST-Bodenfoto. Die gesamte Komposition einschließlich Boden-Kreis öffnet die konkrete SKU in der Produktansicht; der Dialog bietet die Bodenansicht als weiteren Reiter. Ohne belegte `floorName`/`floorNumber` erscheinen weder Bodenname noch Nummer; optionale Beschriftung vorbereitet. Datenwerte bleiben quellengerecht, insbesondere fehlende CC-Topfzahlen. Reproduzierbar mit `scripts/build-st-composites.cjs`; Herkunft und Ableitungen in `st/design-assets.json` und `st/SOURCE.md`. Die originale Etikettenschlitz-Illustration erscheint nur bei ST 2840 / ST 3156, ebenso der Sternchenhinweis „Mit Etikettenschlitz“. Diese Reihen nennt die Originalseite (erneut geprüft 17.11.); die endgültige SKU-Zuordnung durch TEKU/PIM bleibt abzustimmen. Keine Etikettenschlitzgrößen ergänzen. Vorteilsbilder und Texte berücksichtigen die Quellunterschiede Standard/B/D und die Etikettenaufnahmen bestimmter Modelle.

V2 ergänzt direkt oberhalb der Maßtabelle die vorhandenen Originalpiktogramme `st/assets/700284-tray-abmessung-abc-pikto.svg` (A/B/C) und `700244-cc-wagen-pikto.svg`. Die kleinen „i“-Buttons an beiden CC-Zeilen bieten jeweils einen lokalen Tooltip statt des V1-Dialogs. „Trays pro CC-Lage“ erklärt die Trayzahl pro einzelner Ablageebene; „Pflanztöpfe pro CC-Lage“ die darin enthaltene Topfzahl. Hover und Tastaturfokus zeigen die Hilfe; Klick hält sie offen, weiterer Klick/Escape/Außenklick schließen. Bei Re-Render wird der alte Tooltip geschlossen, bei Scrollen/Größenwechsel am aktuellen Button ausgerichtet und innerhalb des sichtbaren Bereichs gehalten. Einheitenschalter, Originaldaten und gemeinsame Produkt-/Boden-Komposition bleiben erhalten. `st/v2.js` dekoriert den bestehenden Detailrenderer zuletzt; nur die Maße erhalten die Zeichnungen. Verpackung und Rechner bleiben unverändert. V1 lädt die Ergänzungen nicht.

### 9.2 MAO V3, MUK V3 und Hänger V3

Vollständige Datenkarte und geprüfte Katalogzuordnungen stehen in `accessories/SOURCE.md`. Gemeinsamer Renderer `accessories/app.js`, Styles und zusätzliche auswählbare Zubehörartikel in `accessories/catalog.js`; Bereichsdateien `mao/`, `muk/`, `mhb/` laden ihre eigenen 5/2/4 Artikel mit 38/4/34 Varianten. Nur geprüfte Kompatibilitäten zeigen; MUK passt laut Katalog zu MAK, nicht belegt zu MAO. MHI 38/45 sind für MAO 25/27 aufgeführt. Fehlende weitere Fotos/Links nicht erfinden. Aktuelle Web-Verpackungswerte haben Vorrang vor abweichenden Katalogzahlen. Hakenmaß im Quellwert mm; Anzeige cm/inch, Erklärung mit Originalpiktogramm. Hänger haben keinen Stellflächenrechner. Bestehende Anfrage bleibt simuliert und seitenbezogen. Seit 20.11. folgen SKU-Bilder, Titel und vertikale Icon-/Wert-/Einheitenspalten dem Rundtopfmuster, mit zwei Spalten für Hänger. Die Bildspalte ist größer; die drei Detailbereiche und Anfragen brechen bei schmalen Karten in eigene Zeilen um. Maßeinheitenwechsel aktualisiert die gestapelten Werte im bestehenden DOM. Nur aktuelle Seiten laden diese Anpassungen.

Die Variantenkacheln rahmen die vollständige Ausführung einschließlich Auswahlstatus, Bestellnummer, Merkliste und vorhandener Siegel ein. In MUK und Hänger V2 zeigen „Passende Ampeln“, „Passende Hänger“ und „Passende Untersetzer“ einzelne Karten und Gruppen bis drei Produkte mittig mit kompakten Anfragebuttons. Größere Gruppen verwenden weiterhin das Karussell. Die Querverweise unter den Produktgruppen sind entfernt.

MAO V3 öffnet „Passendes Zubehör“ bei MAO 25/27 als nativen Dialog. MHI 38/45 verwenden die katalogbelegte Zuordnung aus dem MAO-Artikel. Der Dialog übernimmt die ausgewählte Ampelvariante und bevorzugt dieselbe Farbbezeichnung beim Hänger. Originalfoto und Maße folgen der konkreten Hängervariante; die Bestellnummer wird im Modal nicht angezeigt. MUK 25 wird nur für MAO 25 als optionale Demo-Zuordnung gezeigt. Seine Farbe wird vorbelegt. Initial ist ausschließlich die Ampel für die Übernahme ausgewählt; Hänger und Untersetzer bleiben optional und abgewählt. Beide Zubehörfelder bieten unten rechts normal gesetzte 14-px-Links „Weitere Produktinfos“ zur konkreten aktuellen PDP. Der Hängerlink folgt MHI 38/45, MUK 25 führt zu `muk/?version=v3#article-0`; neuer Tab erhält die laufende Bundle-Auswahl. Die drei Aktionen übernehmen alle angehakten Artikel und Farbvarianten in die vorhandenen Listen.

MUK und Hänger V3 öffnen „Passendes Zubehör“ im nativen Dialog mit dem MAO-Layout. Vorausgewählt ist ausschließlich die auf der PDP aktive SKU-Variante. Links stehen belegte Ampelmodelle (MAK, MAO, VAA oder TCA je nach SKU) mit ihren Originalvarianten. Rechts folgen die katalogbelegten Untersetzer bzw. Hänger zur links gewählten Ampel über `relatedSaucers`/`relatedHangers` und `via`. Ein Modellwechsel behält die Farbfamilie, sofern verfügbar, und erhält die Auswahl rechts nur, wenn der Artikel weiterhin passt. Ein neuer Zubehörartikel ist zunächst abgewählt. Ohne passende Zuordnung zeigt die rechte Karte den fehlenden Eintrag an. Weitere Katalog-Gefäße ohne lokale Variantendaten stehen im Dialog als aufklappbare Liste. „Weitere Produktinfos“ öffnet die aktuelle Clickdummy-PDP mit Artikelanker oder die jeweilige Originalseite im neuen Tab. Muster, Angebot und Merkliste übernehmen die angehakten konkreten Varianten gemeinsam. Die MAO-25-Demo bleibt auf MAO beschränkt. Chromium-Prüfung am 03.12.2026: alle sechs SKU-Dialoge, Modell-/Farbwechsel, drei Listen und beide Anfrageformulare, Merklisten-Erhalt beim V2-Wechsel und Reload, MAO-Links, Dialoglayout bei 390/768/1440 px sowie lokale Dateien und Bildprüfsummen.

BP zeigt Bodenbilder im Kreis und den gleichen umschaltbaren Bilddialog wie VCG. ST verwendet die gemeinsame Produkt-/Boden-Komposition gemäß Abschnitt 9.1; das Bodendetail bleibt mangels PIM-Foto ausdrücklich Serienillustration. Verpackungsdaten aller aktuellen Bereiche folgen dem zeilenweisen Rundtopfmuster; Maßeinheit-Icon wird nach jedem Filteraufbau gesetzt.

### 9.3 SH und STG V2

`sh/data.js` und `stg/data.js` nutzen den gemeinsamen Zubehör-Renderer. Drei direkte SKU-Bereiche in Quellenreihenfolge: Varianten (einfarbiger Farbfächer), Passende Rundtöpfe (Originalpiktogramm) und Verpackungsdaten (beschriftete Zeilen). SH hat keine Quellmaße und zeigt daher keinen Einheitenschalter. STG zeigt Durchmesser und Höhe in der SKU-Zeile, im Hero und als Filter mit cm/inch. Beide behalten Bilddialog, Merkliste und simulierte Muster-/Angebotsanfrage.

Die neun STG-Artikel und 44 Zuordnungen bilden den Stand der deutschen Produktseite vom 26.11.2026 ab. SH 17 und SH 19 zeigen je sechs Töpfe. Für SH 17 ist MCI 17 als Demo-Zuordnung gekennzeichnet. Die übrigen SH-Kacheln sind anhand des TEKU-Katalogs 2026 ausgewählt. Quellen, Originalfelder und Einschränkungen stehen in `accessories/SOURCE.md`.

### 9.4 Serienköpfe und Marketingquellen

`series-marketing.js` enthält den auf Wunsch gekürzten VCG-Text und eigene B2B-Texte für die übrigen sieben aktuellen Produktseiten. Die zwei weißen Serienkarten haben nach der Korrekturvorlage vom 01.12.2026 dieselbe Geometrie im gemessenen Seitenverhältnis **637:560** (Breite:Höhe, ≈ 1,1375:1). Die zuletzt markierte Vorlage `image(20261201-154701).png` misst links 637 × 560 px, rechts durch Rasterung 636 × 560 px. Dieses Verhältnis bleibt auch bei schmalen Viewports erhalten; unter 851 px stehen die Karten untereinander. Die frühere quadratische Vorgabe und die Näherung 1,17:1 sind ersetzt. Der türkise Miniaturrahmen misst in der Vorlage **180 × 110 px**, hat daher ausdrücklich `aspect-ratio: 180 / 110`, 2 px Rahmen in #68c5bf und 10 px Radius. Seine Höhe hängt nicht mehr von der verfügbaren Zeilenhöhe ab. Alle Ansichten und alle acht aktuellen PDPs verwenden dieselbe rechteckige Geometrie.

Die Texte beginnen am oberen Innenrand. Nur die erste Produktansicht ragt oben über die Karte. Miniaturen wechseln die Ansicht innerhalb der Karte, das Hauptbild öffnet den Dialog. Vorteile nutzen maximal zwei zentrierte Spalten. Downloads fluchten mit dem Serienkopf und damit mit dem gemeinsamen Filter-/SKU-Rahmen. Downloadtitel sind Aeonik Bold (700), responsiv 20–28 px; die kleineren Aktionsbeschriftungen bleiben Regular (400). Der bestehende Empfehlungsblock fluchtet mit der SKU-Spalte gemäß Abschnitt 4.2. Grundlage sind die VCG- und ST-Liveseiten und die Screenshots vom 01.12.2026. VCG nutzt das Originalbild 456560, ST das Tray 572790. Die Auswahl erfolgt über `data-series-marketing`. `product-details.js` hält die Startbilder und den Zustand des Serienkarussells unabhängig vom SKU-Zustand. Bei 320 px bleiben längere Marketingtexte im vorhandenen inneren Scrollbereich vollständig erreichbar; die gemessene Kartenproportion hat Vorrang vor einer automatischen Höhenvergrößerung. Der technische Bilddialog verwendet weiterhin das Bild und die verfügbaren Details des angeklickten Artikels. BP zeigt die vorhandene Bodenansicht als Kreis und öffnet die Produktansicht beim Klick auf das Hauptbild. ST öffnet beim Klick auf die gemeinsame Produkt-/Boden-Komposition die Produktansicht; das Bodendetail aus der Greta-Vorlage bleibt als Serienillustration gekennzeichnet.

| Serie | Quellen der Marketingaussagen |
|---|---|
| VCG | Bereitgestellter Text vom 01.12.2026, kompakt redigiert |
| BP | [Produktseite BP](https://www.poeppelmann.com/de/teku/produkte/bp-jungpflanzen-und-baumschulpaletten) und TEKU-Katalog 2026, Seiten 102–104, 109 |
| ST | [Produktseite ST](https://www.poeppelmann.com/de/teku/produkte/st-transport-und-kulturtrays) |
| MAO | [Produktseite MAO](https://www.poeppelmann.com/de/teku/produkte/mao-ampeln) und TEKU-Katalog 2026, Seiten 66 und 123 |
| MUK | [Produktseite MUK](https://www.poeppelmann.com/de/teku/produkte/muk-untersetzer) und TEKU-Katalog 2026, Seite 64 |
| MHB / MHI / A | TEKU-Katalog 2026, Seite 66 |
| SH | [Produktseite SH](https://www.poeppelmann.com/de/teku/produkte/sh-stockhalter) und TEKU-Katalog 2026, Seite 47 |
| STG | [Produktseite STG](https://www.poeppelmann.com/de/teku/produkte/stg-stuetzgitter) |

[Katalog TEKU 2026](https://static.poeppelmann.com/assets/712404/teku-katalog-de-2026.pdf).

### 9.5 Startseite V1

Gestaltung, Kategorie-Fotos und TASPO-Partnerlogo stammen aus den vier gelieferten Startseiten-Screenshots von Greta (01.12.2026). Der Hero verwendet [das Originalfoto von Pöppelmann](https://static.poeppelmann.com/assets/712276/teku-innovation-performance-header.webp) mit Eigenformat für Desktop und Mobil. Der Kataloglink verweist auf den offiziellen TEKU-Katalog 2026. Bilder und die Auswahl der Rundtopfserien nutzen die bekannten Assets des Entwurfs. MAO verweist auf den lokalen V2-Entwurf, MAK auf die öffentliche Produktseite.

## 10. Fehlende Funktionen und noch offene Arbeit

- ST V2 ist umgesetzt; GP und weitere Tray-Serien sind nicht Teil des aktuellen Auftrags.
- ST 2840/8-13 und ST 2840/8-13 D: Quellfeld „Töpfe pro CC-Lage“ fehlt, deshalb „Keine Angabe“. Keine selbst berechnete Zahl als Originalwert ausgeben. Es gibt keine zusätzlichen ST-Bodenfotos oder weiteren Farben im extrahierten Variantenbestand.
- Zusätzliche Produkt-Rand-/Bodendetailfotos, Patenttexte oder andere Farbabbildungen: nur mit Vorlage/Originalquelle ergänzen.
- VCG/BP/ST folgen der November-Gestaltung mit zwei gleichwertigen Anfragebuttons und seitlichen Aufklapppfeilen. Bei BP bleibt eine nicht zugeordnete Aushebeplatte deaktiviert. Neuheiten nur nach TEKU-Freigabe; das Beispiel an VCG 11 ist ausdrücklich als solches gekennzeichnet.
- Ein echtes Anfrage-Backend, Anmeldung, Preise, Verfügbarkeit, CRM-Anbindung oder dauerhaft gespeicherter Warenkorb gehören nicht zum derzeitigen Dummy.
- Eine allgemeine CC-Wagenplanung über mehrere Ebenen wird nicht berechnet.
- Produktnavigation mit mehreren BP-Aushebeplatten ist in der Komponente vorhanden, aber im aktuellen Datenbestand nicht real belegbar.
- Ob ein bestimmtes spätes Detail bereits „fertig“ ist, immer im aktuellen Code und gegebenenfalls in der gerenderten Ansicht nachprüfen.

## 11. Dateikarte und technische Stolperstellen

| Änderung | Zuerst ansehen | Mitbetroffene Bereiche |
|---|---|---|
| Aktuelle Bildkomposition, Dialog, Boden-Kreis und Verpackungszeilen | product-details.js, product-details.css; assets/technical-composites/, st/assets/technical-composites/; scripts/build-st-composites.cjs | Alle aktuellen Bereiche; als letzte Dateien laden |
| MAO/MUK/Hänger/SH/STG | accessories/app.js, catalog.js, styles.css, SOURCE.md; data.js im jeweiligen Bereich | Gemeinsame Listen/Anfrage, product-details.js, version-switch.js |
| Zubehörauswahl MAO/MUK/Hänger V3 | mao/cross-selling-v3.js/css, accessories/bundle-dialog.js und catalog.js | Opt-in je PDP; gemeinsames Modal-Layout; Mehrfachübernahme über selection-current.js |
| November-Gestaltung, Icons, Neuheiten und Bildadapter | design-review.js, design-review.css; assets/filter-unit.svg | Zuletzt in allen drei aktuellen HTML-Dateien geladen; Archive unverändert |
| Startseite V2 | startseite/index.html, home-v2.js/css; home.css | Suchbares Dropdown, Kategorie-V2-Einstieg; V1 nutzt home.js |
| Kategorie Rundtöpfe V2 | kategorie-rundtoepfe/index.html, category-v2.js/css, category-request.js; category.css, catalog.js | Sticky-Ergebnisse, Karten-CTAs, VCG V13; V1 nutzt category.js |
| Bereiche/Versionsauswahl | version-switch.js; index.html, bp/index.html, st/index.html | Aktuell + Archive |
| cm/inch-Anzeige | measurements.js (VCG), rectangular-measurements.js (BP/ST), measurements.css | Aktuelle Seiten; Quelldaten/Filterwerte und Archive erhalten |
| VCG-Daten/Filter/Grundfunktionen | data.js, app.js | Aktuelle Ergänzungen können Renderer ersetzen |
| Aktuelle VCG-Zeile/Technik | latest.js, technical.js, technical.css, v4.css | v8.js und späte CSS-Regeln |
| VCG-Kacheln/Zeiger/Tray-Fortschritt | v8.js, v8.css, certificates.js | Aktuelle Auswahl in selection-current.js; Archiv/Basis in v3.js |
| BP-Maße/Filter/Zeilen/Daten | bp/app.js, bp/data.js, bp/styles.css, bp/v2.css | bp/review-update.* |
| BP-CC-Hilfe/Listenleiste/Produktnavigation | bp/review-update.js, bp/review-update.css | Shared Listen und setCollapsed |
| VCG V14 Größenraster, SKU-Fotos und Siegel | vcg-current.js, v13-journey.css | Bereichsspezifische Gestaltung aus V13; Archive unverändert |
| Gemeinsame aktuelle Listen/Anfrage/Merkliste | selection-current.js, request-current.js, favorites-current.js, selection-current.css | Alle acht aktuellen PDPs; Archive behalten ihre Module |
| Archivlisten | v3.js, v3.css; VCG V13: v13-selection.js | Vorherige Versionen; aktuelle Listen in selection-current.js |
| Gemeinsame aktuelle Anfragestile | inline-request.css, request-form.css, selection-current.css | Alle aktuellen PDPs; neue Logik in request-current.js |
| ST-Seite / Originaldaten | st/index.html, v2.js/css, app.js, data.js, styles.css, interaction.js; V1: st/v1.html | source-data.json, asset-manifest.json, SOURCE.md; keine BP-Zellmaße |
| Fluchten/automatisches Einklappen | catalog-xd.js, catalog-xd.css | Alle drei aktuellen Bereiche |
| Ältere Produktnavigation | review.js, review.css | Kann für nicht ersetzte Bereiche weiterhin wirksam sein |
| Technische Reiter | technical.js | Beide Bereiche; Rechner wird später dekoriert |
| Kreisrechnung | space-calculator/engine.js, component.js | Geteilte Styles für Rechtecke beachten |
| Rechteckrechnung | space-calculator/rectangular-engine.js, rectangular-component.js | BP und ST |
| Aktuelle Beschriftung / SKU-begrenzte Scrollspalten | latest.js, bp/app.js, st/app.js, catalog-update.js, catalog-update.css | Alle drei aktuellen Bereiche; Filter und Listen in Hosts; Archive unabhängig |
| SVG-Anordnungsanimation | space-calculator/diagram-motion.js | Beide aktuellen Rechnerkomponenten |
| Modal/CTA/Seitenadapter | space-calculator/integration.js, modal.css | Beide Geometrien und drei aktuelle index.html |
| Archivierung | versions/, bp/versions/, mao/v1.html | Relative Pfade und Umschalter |
| Prüfnachweise | tests/ und die Fachdokumente | Historische Prüfungen nicht als neue ausgeben |

**Ladereihenfolge ist Teil der Funktion.** Das Projekt verwendet globale Funktionen, die spätere Skripte dekorieren/überschreiben. renderProducts, renderRow, renderDetail und die Collapse-Setter nicht isoliert neu definieren, ohne vorhandene Wrapper zu berücksichtigen.

Aktuelle VCG-Ladereihenfolge grob: app.js → selection-current.js → technical.js → latest.js → v4.js → catalog-xd.js → review.js → Rechneradapter → certificates.js/v8.js → request-current.js → Maßeinheiten-/Design-/Bildadapter → vcg-current.js → favorites-current.js → current-pdp-links.js. BP/ST/Zubehör verwenden entsprechend ihre eigenen App-/Datenrenderer und dieselben gemeinsamen Listen/Anfragen. Alle acht behalten ihre bereichsspezifische technische Darstellung, Einheitenadapter und Rechner. `design-review.js/css` und `product-details.js/css` bleiben die bestehenden späten Gestaltungs-/Bildadapter. ST V2 lädt zusätzlich seine Diagramm-/Tooltip-Ergänzung. MAO, MUK und Hänger V3 laden ihre Bundle-Adapter. Die tatsächlichen script-Tags prüfen; diese Kurzfolge ersetzt keine Prüfung von index.html. Archive behalten ihre ursprüngliche Reihenfolge und Runtime.

CSS ebenfalls in tatsächlicher Reihenfolge prüfen. Ein früher Treffer in styles.css ist oft nicht die am Ende wirksame Regel. Vorhandene Media-/Containerqueries sowie Scope-Klassen beachten: rounds-v8 und bp-review sind bereichsspezifisch, catalog-xd und v3-Dateien geteilt.

Besonders beachten:
- Root-relative Annahmen können unter bp/ und Archivpfaden brechen.
- data-* Attribute steuern bestehende Klickhandler; bei Umbenennungen alle betroffenen Handler prüfen.
- Handler in Capture-Phase können vor einem neuen Bubble-Handler laufen.
- Re-Render ersetzt DOM-Knoten. Zustand, Fokus, Artikel-ID und gespeicherte Farbvariante nicht an flüchtige Elemente binden.
- Neue ResizeObserver/Listener beim Re-Render aufräumen; keine vervielfachten Reaktionen.
- Rechner liegen im offenen Shadow DOM. Für UI-Tests zugängliche Rollen oder passende Shadow-DOM-Locators nutzen; Dokument-CSS greift dort nicht direkt.
- Bei neuen Textänderungen Sichtbarkeit und Platz prüfen: „Länge Anzuchtpalette“ passt nicht dreimal nebeneinander in die schmale Zusammenfassung.
- Nach Änderungen an gemeinsamem JS/CSS passende Cacheparameter in allen betroffenen aktuellen HTML-Dateien aktualisieren.

**Prüfstand 17.11.2026:** Syntaxprüfung `design-review.js` / `catalog-update.js`, Diff-Whitespace und DOM-Interaktionen VCG/BP/ST bestanden (Listen/Zähler und aktive Icons, beide Anfragearten und Artikelmengen, vollständiger zweistufiger Ablauf, Vor-/Zurück und Datenerhalt, Fortschritt 0/50/100, cm/inch, Galerie nach erneutem Artikelwechsel, Detailzoom, Sternchenabgrenzung, weitere Artikel). Keine neue Rechnerlogik. Lokale visuelle Browserprüfung durch die Umgebung blockiert; responsive Geometrie und Pixelvergleich nicht als geprüft ausgeben.

**Prüfstand 20.11.2026:** Gemeinsame Maßband- und Monochrom-Icons live in allen sechs Bereichen nach Einheitenwechsel/Filter-Neuaufbau geprüft. MAO/MUK/Hänger: größere SKU-Ansichten und gestapelte Maßspalten bei 1363 px sowie Browserzoom-Ansichten mit ca. 909/454/340 CSS-Pixeln, ohne horizontales Seitenüberlaufen in den geprüften Zuständen. MUK-Kartenleiste bei zwei geschlossenen Artikeln vollständig im Dokumentfluss (`overflow: visible`, `scrollHeight == clientHeight`); nach Detailöffnung normale Begrenzung ohne unnötigen Scrollbalken. MAO nach Durchmesserfilter auf einen Artikel ebenfalls im kurzen Zustand. DOM-Integration aller sechs Bereiche bestanden. Lokaler Chromium-Prozess weiterhin blockiert; die visuelle Prüfung erfolgte im verbundenen Live-Browser. Keine Geräteemulation oder pixelgenaue Prüfung von 390/768/1440 px behaupten.

Aktuelle Ladereihenfolge: `selection-current.js` ersetzt das jeweilige alte Listenmodul an dessen bisheriger Stelle. `request-current.js` ersetzt das alte Formularmodul. `favorites-current.js` und `selection-current.css` werden zuletzt ergänzt. Nur VCG lädt zusätzlich `vcg-current.js` für seine bisherigen Filter-/Siegelverfeinerungen, nur ST `st/v2.js/css` für Zeichnungen/Tooltips, nur MAO `cross-selling-v3.js/css` für das Bundle. `current-pdp-links.js` verwendet die aktuelle Bereichszuordnung aus dem Versionsumschalter, damit vererbte interne Produkt-/Menülinks in aktuellen PDPs zur jeweils neuesten Version führen. Explizite Archive laden diesen Adapter nicht.

## 12. Prüfkatalog: je nach Auftrag auswählen

Nicht für jede Textkorrektur die gesamte Anwendung erneut prüfen. Betroffene Funktion plus unmittelbar verbundene Abläufe verifizieren. Änderungen an gemeinsamen Dateien oder Rechenlogik erfordern eine gezielte Prüfung aller betroffenen aktuellen Produktbereiche.

| Auftrag | Mindestprüfung |
|---|---|
| Text/Label | Richtige Stelle und Einheit; keine unbeabsichtigten Treffer in Artikelname/Rohdaten; keine Überlagerung |
| Maßeinheit | Alle drei aktuellen Bereiche: Kurzmaße/Tabellen/Filter/Hero, BP-Zellvolumen und Formhinweise, Filterwerte/Treffer erhalten, spätere Renders, Sprachwechsel, Tastatur und responsive Breiten; Archive und Rechner unverändert |
| Filter | Auswahl setzen/entfernen/resetten; korrekte Trefferzahl und grüner Punkt; beide Filterzustände |
| Listen | Konkrete Farbe hinzufügen/entfernen; Duplikate; Wechsel der Listen; Inhalt nach Filtereinklappen |
| Anfrageformular | VCG/BP/ST immer an erster Stelle der SKU-Spalte, kompakte Artikel-/Farbliste mit eigenen Mengen, Anfrageart und Mengen vor Kontaktdaten in Schritt 1; Filter/Rerenders und Fokus erhalten, laufender Fortschritt, Außenklick/X und Datenerhalt. Beide Schritte/Einstiege, Pflichtwerte, Mengen, exakte Farben und simulierter Abschluss |
| Aufklappbereich | Öffnen/Schließen/Wechsel; automatisches Einklappen; bestehende Inhalte; VCG-Zeiger |
| Carousel | VCG/ST: seitliche blaue Pfeile, maximal fünf Produkte, ein Produktschritt je Klick, von links füllender Balken, Anfang/Ende; BP bisherige Navigation erhalten |
| Technische Bilder | Richtiger Artikel; Ausschnitt/Überlappung; Caption; Zoom; keine unbelegte Umfärbung |
| Rechner | CTA-Pflicht; richtige Vorbelegung; Kontrollwerte; Ausrichtungswechsel; Einheiten; Reset; Fehler; Schließen/Escape/Fokus |
| Versionierung | Altes und neues Routing; drei Kategorien; relative Bilder, Fonts und Skripte |
| Geteiltes CSS/JS | VCG, BP und ST; Desktop und mindestens eine schmale Ansicht |
| Filter/Sticky-Listen | VCG V13: links beide Zustände ab 701 px und mobil kompakt sticky bis zum SKU-Ende; übrige PDPs links statisch; rechte Listen unverändert am Anfang/Mitte/Ende der SKU-Liste und nach Höhenänderung begrenzt; mobile Schnellzugriffe erhalten |
| Empfehlungsblock | Linke/rechte Außenkante und Überschrift bündig mit SKU-Spalte, bei beiden Filterzuständen und schmalen Breiten |

**Prüfung 03.12.2026 (Greta-Abgleich):** Syntax-/Diffprüfung, lokale HTML-Ressourcen der vier geänderten Einstiege sowie alle 30 ST-Kompositionen und 31 Bild-Prüfsummen bestanden. Chromium-Ansichten in Vorschau-Frames mit 390/768/1440 px Breite: VCG-Fotos/Varianten ohne Überlagerungen, vollständiger Filter ohne inneren Scrollbalken, ST und Kategorie ohne horizontalen Überlauf; Kategorie-CTAs durchgehend exakt 30 px hoch. Seriensuche mit Scrollpfeilen, gezogenem Griff (60 % erreicht), Home/End und Escape; Suchauswahl/Journey über Kategorie zu VCG; zwölf/17 Durchmesser, gewählter 19-cm-Wert nach Einklappen und Reset auf 14 Artikel; Variantenwahl und konkrete Merklistenfarbe; ST-Komposition → Produktansicht → Bodenansicht und Maßlabels cm/inch geprüft. Kategorie-Demoanfrage und BP-Technikansicht als gemeinsame Regression geprüft. Keine neue Rechenlogik; keine erneuten Rechentests erforderlich.

**Prüfung 03.12.2026 (gemeinsame Anfrage / neue PDP-Versionen):** Alle acht aktuellen Bereiche im Chromium: erster Artikel mit Muster+Angebot, zweiter nur als Muster; erhaltene erste Musteranzahl und Kontaktname bei Live-Ergänzung. MAO-25-Bundle mit Ampel/MHI/MUK und beiden Arten beim Checkout; einzelne Musterart abwählen, Mengen 2/1500 erhalten, vollständiger zweistufiger Dummy-Abschluss; nur offene MHI-Mustervormerkung und drei Merklistenartikel bleiben bestehen. Neuer Vorgang auf Schritt 2 springt bei neuer Anfrageart nach Schritt 1 mit erhaltener Firma. Auch ein geschlossener Entwurf bleibt geschlossen und übernimmt neue Artikel mit erhaltenem Namen. Große Merkliste/Reload geprüft. MAO-Bundle und Anfrage in 390/768/1440 px breiten Vorschau-Frames ohne horizontalen Überlauf, Defaults und MHI-38/45-/MUK-25-Links geprüft. ST: zwei Originalzeichnungen, lokale Hilfe per Hover/Fokus/Klick/Escape, Packaging-/Maßewechsel und cm/inch; mobiler Tooltip bleibt innerhalb der sichtbaren 375-px-Inhaltsbreite (rechts 363 px). Alle acht unmittelbar vorherigen Versionen und Rückwechsel mit Queryparametern/Artikelanker geprüft; Archive laden keine neue Listen-Runtime. Syntax-/Diff- und Ressourcenprüfung, Archive bis auf Cacheparameter identisch zum veröffentlichten Vorgänger. Rechenlogik unverändert.

Geeignete Breiten für Layoutänderungen: 390, 768, 1440 px, jeweils relevante Filter-/Panelzustände. Rechner zusätzlich 1280 × 720. Nicht nur die Seitenbreite messen: überlappende Labels, abgeschnittene CTAs, unsichtbare Siegel und verdeckte Elemente können auch ohne horizontales Seitenscrollen auftreten.

Passende lokale Checks:

    node --check PFAD_ZUR_GEAENDERTEN_JS_DATEI
    git diff --check
    node --test tests/space-engine.test.cjs tests/rectangular-engine.test.cjs

Bei neuen Rechenänderungen unabhängig begründete Testfälle ergänzen, keine Tests schreiben, die bloß dieselbe Implementierung kopieren. Reine Dokumentationsänderungen benötigen keine erneuten Rechen- oder Browserprüfungen.

**Prüfung am 13.11.2026:** Ergänzend cm/inch bei BP/ST in Kurzmaßen, Maßtabellen, Filtern und ausgewählten Hero-Infos geprüft, einschließlich BP-Zellformen/-volumen, Filtertreffern, Reset, zehn Hin-/Rückwechseln ohne Änderung der Originaldaten, späteren Renders und de/en-US-Zahlenformat. Anfrageeingaben und ST-Carousel-Knoten bleiben beim Umschalten erhalten. Mengenfelder bei VCG/BP/ST in beiden Filterzuständen bei 1440/768/390/360 px nebeneinander und ohne horizontalen Überlauf geprüft; aktive Mengenfelder und Fortschritt/Zurück erhalten. VCG V12, BP V6 und ST V1 im Chromium-Browser: Inline-Anfrage vor allen SKU-Zeilen; mehrere Artikel mit unabhängigen Muster-/Angebotsmengen, nur aktive Mengen sichtbar/erforderlich, ungültige Menge blockiert Weiter, Kontakte danach. 0/50/100 %, Enter/Zurück, X/erneuter Checkout, Außenklick/Escape, Re-Render und Hinzufügen eines weiteren Artikels mit erhaltenem Entwurf sowie vollständiger Dummy-Abschluss geprüft. Responsive 1440/768/390 px in beiden Filterzuständen ohne horizontalen Überlauf; Desktop/Mobil visuell kontrolliert. Alle 30 ST-Datensätze und 372 Topfzuordnungen mit dem bereinigten Originalextrakt abgeglichen; alle 69 lokalen Assets anhand Größe/SHA-256 geprüft. ST-Filter/Reset/weitere Größen, Verpackungsdaten und Carousel mit 15/43 Produkten sowie Einzelprodukt geprüft: maximal fünf Kacheln, ein Schritt, voller Endbalken, deaktivierte Endpfeile und Tastatur. ST-Rechner 39,5 × 29,4 cm / acht Töpfe → sechs Trays / 48 Töpfe auf 1 m²; BP behält Pflanzen. Kategoriepfade und VCG-V8/BP-V3-Archivumschalter geprüft. Zwölf Kreis-/Rechteck-Rechentests bestanden. Nach Bereinigung vier URL-kodierter Dateinamen keine JavaScript- oder Assetfehler. Syntax-/Diffprüfung bestanden; archivierte Laufzeitdateien unverändert.

**Prüfung der V12-Anfrageposition und Mengen am 12.11.2026:** Chromium bei 1440/768/390 px, jeweils beide Filterzustände und beide Schritte. Drei Artikel (VCG 13, VCG 11, VCG 12) ausgewählt: Formular immer erstes Kind der SKU-Spalte vor allen Produktzeilen; Filter-/Listen-Hosts bleiben an ihrer Position. Mengen ausschließlich in Schritt 1, passende Sichtbarkeit/Aktivierung bei Muster/Angebot, ungültige Angebotszahl und Musterzahl über zehn blockieren „Weiter“. Mengen und Kontaktdaten bleiben bei Zurück/Enter, X/erneutem Öffnen, Filter-/Detail-/Einheitenwechsel und Re-Render erhalten; Fokus bleibt bestehen. Fortschritt 0/50/100 und vollständiger Dummy-Abschluss mit beiden Mengen und drei Artikeln geprüft. Eine durch einen späteren Checkout aktivierte ungültige Menge wird vor Abschluss auf Schritt 1 zurückgeführt. Kein horizontaler Überlauf oder innerer Formular-Scroller; kein Anfrage-Pfeil/temporärer Kopf mehr. Desktop/Mobil visuell kontrolliert; BP-Modal unverändert und keine JavaScript-/Assetfehler. Syntax-/Diffprüfung bestanden.

**Prüfung der V12-Produktzuordnung und cm-Anzeige am 10.11.2026:** Chromium bei 1440/768/390 px mit offenem/kompaktem Filter: cm/inch-Kurzmaße, Maßtabelle und Durchmesserfilter; wiederholter Einheitenwechsel. Bestehende angefragte SKU bleibt an ihrem Platz, Formular direkt darunter. Weißer Zeiger zentriert unter beiden Anfragebuttons, auch nach Größenwechsel; keine Überlagerung von Kurzmaßen und technischen Schaltern im aktiven Kopf. Sichtbare Artikelliste zeigt die gespeicherten Originalfarben unabhängig von der aktuellen Vorschaufarbe. Zwei Artikel, Neuaufbau mit Erhalt von Eingaben/Fokus/Cursor, Wechsel zu Varianten und zurück, Außenklick/X, Fortschritt 0/50/100 und Inline-Abschluss geprüft. Herausgefiltertes Produkt erhält einen Kopf ohne Filterreset; Anfrage unter letztem SKU wird in der rechten Scrollgrenze berücksichtigt. BP-V6-Modal und V11-Archiv bleiben unverändert; keine JavaScript-/Assetfehler. Desktop-/Tablet-/Mobilansichten visuell kontrolliert; Syntax-/Diffprüfung bestanden.

**Prüfung V12 am 10.11.2026:** Chromium bei 1440/768/390 px, jeweils offene/kompakte Filter. Formular vor den SKU-Zeilen, bündig mit der Ergebnis-Spalte; unveränderte Koordinaten/Breiten der Filter- und Listen-Hosts; kein horizontaler Überlauf oder innerer Formular-Scroller. Gültige Kontaktfelder erhöhen 0 → 50 %, Adresse 50 → 100 %; ungültige E-Mail, fehlende Anfrageart, Leerzeichen-VAT und Musterzahl über zehn senken den Fortschritt/blockieren den nächsten Schritt. Beide Anfragearten, getrennte Mengen, Enter/Zurück und Inline-Abschluss geprüft. Außerhalbklick, Escape, X/erneutes Öffnen, Produkt-/Filter-Re-Render und Einheitenwechsel erhalten Formular/Schritt/Eingaben. Zwei gespeicherte Farben desselben Artikels werden exakt übernommen. Toggle im Browser mit V11 verglichen: 110,5 × 25,5 px gegenüber 130 × 30 px, exakt Faktor 0,85. Desktop-/Tablet-/Mobilansichten und Schritt 2 visuell geprüft; X überdeckt die Prozentanzeige nicht. V11-Routing samt ursprünglichem Modal, unverändertes BP-V6-Modal und fehlerfreie Assets/JavaScript geprüft. Archiv-Runtime/-Assets bytegleich zur Ausgangsbasis. Syntax-/Diffprüfung der geänderten Dateien bestanden; unveränderte Original-SVGs behalten ihr Zeilenformat.

**Prüfung V11 am 10.11.2026:** Chromium bei 1440/768/390 px mit offenem und kompaktem Filter: keine horizontalen Überläufe oder überlaufenden Kurzmaße. Umrechnung aller 14 Artikel unabhängig mit cm³-Volumenformel gegengeprüft; zehn Hin-/Rückwechsel ohne Rundungsdrift oder veränderte Quelldaten. Maßtabelle, Hero, Durchmesser-/Volumenfilter, Filterreset, leere Treffer, Verpackungszahlen, spätere Re-Renders, erhaltene Tray-Knoten/-Position und Musteranfrage geprüft. Tastaturwahl per Space/Enter sowie Zahlenformat de/en-US geprüft; Umschaltung in beiden Sprachen zugänglich. Desktop, Tablet, Mobil und Maßtabelle visuell kontrolliert. V10-Archiv und Rückroute auf V11, BP-V6-Kategoriepfad sowie alle Archiv-Runtime-/Assetbytes gegenüber vorherigem HEAD geprüft. Keine JavaScript-/Assetfehler; Syntax-/Diffprüfung bestanden.

**Prüfung der zweistufigen Anfrage am 05.11.2026:** Beide Bereiche im Chromium-Browser jeweils über Muster- und Angebotsliste geprüft: Schrittvalidierung inklusive leerer Felder, ungültiger E-Mail und Leerzeichen in der Umsatzsteuer-ID; kombinierte und einzelne Anfragearten, getrennte Mengen, Enter-Bedienung, Zurückgehen mit Datenerhalt und vollständiger Dummy-Abschluss. Internationale Adresse mit alphanumerischer PLZ sowie optionaler Region geprüft. Bei 1280/768/390 px kein horizontaler Überlauf; Aktionsleiste erreichbar. Beide Schritte visuell kontrolliert; keine JavaScript-/Assetfehler. Syntax-/Diffprüfung bestanden.

**Prüfung V10/BP V6 am 05.11.2026:** Statischer Filter in beiden Zuständen, unverändertes Mitlaufen und SKU-Ende der rechten Spalten sowie Empfehlungsfluchten bei 1774/1280/768/390 px im Chromium-Browser geprüft. Tray-Navigation mit 0/1/3/5/6/10/20 temporär wiederholten Originalzuordnungen: maximal fünf Produkte, ein Schritt je Klick, schnelle Dreifachklicks, Fortschritt und deaktivierte Endpfeile geprüft. Archivrouting V9/BP V5 samt bisherigen Sticky-Filtern und lokalen Assets geprüft; keine JavaScript-/Assetfehler. Syntax-/Diffprüfung bestanden.

**Prüfung der Scrollanpassung vom 05.11.2026:** Beide Bereiche im Chromium-Browser bei 1774/1280/768/390 px geprüft. Desktop-/Tabletfilter und rechte Seitenspalten am Anfang, beim Scrollen und exakt am letzten SKU kontrolliert; lange Filter intern scrollbar. Mobile kompakte Filterleiste und begrenzte Schnellzugriffe geprüft. Filterauswahl aktualisiert die Grenze; Musterliste und Anfrageformular bleiben bedienbar. Keine JavaScript- oder Assetfehler; Syntax-/Diffprüfung bestanden.

**Prüfung der Anpassung vom 05.11.2026:** Formular in beiden Bereichen über Muster- und Angebotsliste geöffnet; gemeinsame Auswahl, getrennte Mengen, Pflichtbestätigung und Umsatzsteuer-ID einschließlich Leerzeicheneingabe geprüft. Leere Anfrageart blockiert den Abschluss. BP-Primärfarbe und „Varianten“-Beschriftungen kontrolliert; Formularbreiten 390/768/1440 px ohne horizontalen Überlauf. JavaScript-Syntax und Diffprüfung bestanden; keine Browserfehler oder fehlenden Assets.

**Prüfung V9/BP V5 am 30.10.2026:** zwölf Rechentests und Syntax-/Diffprüfung bestanden. Beide Bereiche im Chromium-Browser bei 390/768/1440 px geprüft; Rechner bei 1280 × 720 ohne inneres Scrollen, beide Wechselrichtungen mit 1000 ms, Gegenwechsel während der Animation und reduzierte Bewegung. Punktnavigation mit temporär wiederholten Originalkacheln für 1/5/6/20 Einträge bis zum Ende geprüft; diese Testdaten werden nicht gespeichert. V8/BP V4 sind eigenständig archiviert.

**Historischer Prüfstand:** Vor der Dokumentrevision bestanden zwölf Rechentests. Der BP-Dialog wurde bei 1280 × 720 mit 598 px Inhaltshöhe ohne inneres Scrollen geprüft; Mobilansicht und genannte Kontrollwerte wurden im Browser kontrolliert. Das ist kein Nachweis, dass eine spätere Änderung diese Prüfungen automatisch wieder besteht.

Fehlt in einer Sitzung Browser/Runtime, verbleibende Prüfung klar als nicht ausgeführt benennen. Keine simulierten Tests oder erfundenen Screenshots/Deploymentmeldungen.

## 13. GitHub, Veröffentlichung und Übergabepflege

Seit dem Nutzerauftrag vom 03.12.2026 ist das Arbeits- und Veröffentlichungsziel ausschließlich `areichpp/teku-clickdummys` (beruflicher Account). Der aktuelle Dateistand einschließlich aller Versionsarchive sowie die vollständige bisherige Git-Historie aus `areich135/GPT` wurden übernommen. Das bisherige Repository bleibt als historische Referenz unverändert; weitere Änderungen erfolgen ausschließlich im neuen Projekt.

Veröffentlichungsweg: GitHub Pages, Branch `main`, Repository-Stamm `/ (root)`; `.nojekyll` ist vorhanden. Pages ist in den Einstellungen für `main` und `/ (root)` aktiviert; HTTPS ist erzwungen. Der importierte Dateistand und die vollständige Git-Historie sind geprüft. Das Pages-Deployment des importierten Stands war erfolgreich; alle zehn aktuellen Bereiche sowie VCG V12/V1 und BP V1 wurden am 03.12.2026 im Live-Browser unter der neuen Adresse ohne defekte Bilder geprüft. Aktuelle Bereichslinks führen auf die neue Pages-Adresse. Das GitHub-Plugin bietet keine Pages-Einstellungsaktion; die Konfiguration wurde in der angemeldeten GitHub-Browsersitzung geprüft. Der einmalige, ausdrücklich freigegebene Importablauf wurde nach erfolgreichem Import wieder entfernt. Nach künftigen Veröffentlichungen Deployment und relevante öffentliche Einstiege erneut prüfen. Kein zusätzliches Hostingprojekt erzeugen.

Das neue Repository ist derzeit öffentlich. Bei GitHub Free benötigt Pages ein öffentliches Repository; ein privates Repository mit öffentlicher Pages-Website erfordert bei diesem persönlichen Account GitHub Pro. Eine Sichtbarkeitsänderung wurde nicht beauftragt. Merklisten im Browser sind an die Website-Adresse gebunden und werden nicht automatisch vom bisherigen Auftritt übertragen.

Vor Schreiben Branch-Head und lokalen Zustand prüfen. Nur eigene, zum Auftrag gehörende Dateien ändern. Nutzeränderungen nicht überschreiben. Geprüften erwarteten Head für die Branchaktualisierung verwenden; kein Force-Push.

Direkter Shell-Push kann ohne Anmeldung scheitern. Die verbundene GitHub-Anbindung kann Textänderungen über create_tree mit content, create_commit und update_ref übertragen. Binärbilder gegebenenfalls als passende Blobs. Ein Commit ist noch kein erfolgreiches Pages-Deployment.

Auf ausdrücklichen oder fortgeltenden Veröffentlichungsauftrag veröffentlichen, ohne unnötige Rückfrage. Diese Übergabe allein erteilt keine neue Freigabe für sachfremde Veröffentlichung. Verlangt die automatische Prüfung eine konkrete Zustimmung, die Blockade und den echten Grund knapp erklären; nicht über einen anderen Weg umgehen.

Nach Codeveröffentlichung Deploymentabschluss und relevante öffentliche Dateien prüfen; im Ergebnis den direkten Versionslink nennen. „Im Repo gespeichert“, „Deployment läuft“ und „öffentlich erreichbar“ sauber unterscheiden.

Nicht committen: Zugangsdaten, lokale Vorschaukonfiguration, .openai-Vorschauverzeichnis, preview-dist, temporäre Screenshots, große Dumps oder Chatprotokolle.

Nach einer abgeschlossenen Änderung:
1. Betroffene aktuelle Versions-/Featureangaben in dieser Datei aktualisieren.
2. Bewusst gelassene Unterschiede/fehlende Daten erhalten oder auf ausdrücklichen Auftrag korrigieren.
3. Neue dauerhafte Entscheidung an der passenden Stelle eintragen und überholte ersetzen.
4. Umfangreiche Formeln, Rohdaten und Prüflogs in Fachdokumenten belassen; keine stetig wachsende Gesprächschronik anhängen.
5. Geänderte Runtime-Dateien und tatsächlich ausgeführte Prüfungen im Abschluss knapp nennen.

## 14. Verwendung in einem neuen ChatGPT-Projekt

Diese Markdown-Datei als Projektquelle hinterlegen. GitHub im neuen Chat auswählen/verbinden. Die Datei im Repository ist die laufend gepflegte Fassung; eine hochgeladene Projektkopie bei wesentlichen Änderungen ersetzen.

Empfohlener Startauftrag:

    Arbeite im Repository areichpp/teku-clickdummys.
    Lies zuerst AGENTS.md und docs/PROJECT_HANDOVER.md.
    Prüfe den aktuellen Stand.
    Verwende die aktuelle Repo-Fassung, falls die hochgeladene Übergabe älter ist.

    Meine nächste Aufgabe: …

Zum konkreten Auftrag bei Bedarf Produktbereich, Version, gewünschte Änderung, neue Grafik und „aktuelle Version aktualisieren“ oder „neue Version“ ergänzen. Bereits dokumentierte Designregeln nicht jedes Mal neu abschreiben.

Ist der Repository-Zugriff nicht verfügbar, kann die hochgeladene Übergabe nur die fachliche Grundlage liefern. Ein fehlender Codezugriff darf nicht als erfolgreiche Umsetzung oder Veröffentlichung ausgegeben werden. Ist ein alter Screenshot für die neue Aufgabe entscheidend und nicht verfügbar, genau diese fehlende Vorlage benennen.

Ein neuer Chat muss nicht jede alte Nachricht lesen. Er soll die hier festgehaltenen Entscheidungen anwenden, den tatsächlichen Code überprüfen und nur die für die nächste Aufgabe erforderlichen Detailquellen laden.
