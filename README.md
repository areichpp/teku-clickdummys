# TEKU Produktseiten – Clickdummys

Die Kopfzeile führt zur Startseite, zu acht Produktdetail-Entwürfen und zur Kategorie Rundtöpfe.

- **Startseite:** V2 mit durchsuchbarem Kategorien-/Serien-Dropdown.
- **Kategorie Rundtöpfe:** V2 mit mitlaufenden Ergebnissen und direkten Muster-/Angebotsbuttons in den Serienkarten. V1 bleibt erreichbar.
- **Rundtöpfe / VCG:** V14 mit SKU-begrenztem Sticky-Filter, großer Merkliste und live ergänzter Anfrage; V1–V13 bleiben über den Versionsumschalter erreichbar.
- **Anzuchtpaletten / BP:** V7 mit 20 Artikeln, eigenem Rechteckrechner und animiertem Ausrichtungswechsel; V1–V6 bleiben erreichbar. Plug-, Tray- und Zellmaße sind separat benannt.
- **Trays / ST:** V2 mit 30 Transport- und Kulturtrays, Maßzeichnung und CC-Wagen oberhalb der Maßtabelle sowie lokalen CC-Lagen-Tooltips. V1 bleibt über den Versionsumschalter erreichbar.

- **Ampeln / MAO:** V3 mit 5 Artikeln, 38 Varianten und Zubehörauswahl im Dialog. V1 und V2 bleiben über den Versionsumschalter erreichbar.
- **Untersetzer / MUK:** V3 mit 2 Artikeln, 4 Varianten und Zubehördialog für passende Ampeln und Hänger.
- **Hänger / MHB, MHI, A:** V3 mit 4 Artikeln, 34 Varianten und Zubehördialog für passende Ampeln und Untersetzer.
- **Stockhalter / SH:** V2 mit SH 17 und SH 19, Verpackungsdaten und je sechs Rundtopfkacheln.
- **Stützgitter / STG:** V2 mit 9 Artikeln, Durchmesser und Höhe, Verpackungsdaten und passenden Rundtöpfen.

Die aktuellen Produktdetail-Entwürfe enthalten die rechten Listen für Muster, Angebote und Merkliste. Anfragen werden nur simuliert. Der VCG-Stellflächenrechner berechnet die Stückzahl für Viereck- und Dreieckverband mit dem hinterlegten Durchmesser des gewählten VCG-Artikels.

- [Startseite V2 öffnen](https://areichpp.github.io/teku-clickdummys/startseite/?version=v2)
- [Kategorie Rundtöpfe V2 öffnen](https://areichpp.github.io/teku-clickdummys/kategorie-rundtoepfe/?version=v2)
- [Rundtöpfe V14 öffnen](https://areichpp.github.io/teku-clickdummys/?version=v14)
- [Anzuchtpaletten BP V7 öffnen](https://areichpp.github.io/teku-clickdummys/bp/?version=v7)
- [Trays ST V2 öffnen](https://areichpp.github.io/teku-clickdummys/st/?version=v2)
- [ST-Quellen und Datenzuordnung](st/SOURCE.md)
- [Quellen, Datenzuordnung und tatsächliche Prüfungen](docs/sources-2026-10-22.md)

- [Ampeln MAO V3 öffnen](https://areichpp.github.io/teku-clickdummys/mao/?version=v3#article-3)
- [Ampeln MAO V1 öffnen](https://areichpp.github.io/teku-clickdummys/mao/v1.html?version=v1)
- [Untersetzer MUK V3 öffnen](https://areichpp.github.io/teku-clickdummys/muk/?version=v3)
- [Hänger V3 öffnen](https://areichpp.github.io/teku-clickdummys/mhb/?version=v3)
- [Stockhalter SH V2 öffnen](https://areichpp.github.io/teku-clickdummys/sh/?version=v2)
- [Stützgitter STG V2 öffnen](https://areichpp.github.io/teku-clickdummys/stg/?version=v2)
- [Neue Serien: Quellen und Kompatibilitäten](accessories/SOURCE.md)

## Changelog

### 03.12.2026 · Zubehördialoge für Hänger und Untersetzer V3

- „Passendes Zubehör“ übernimmt die aktuelle SKU-Farbe. Der Hänger bzw. Untersetzer ist oben vorausgewählt, Ampel und weiteres Zubehör sind zunächst abgewählt.
- Links lassen sich Ampelmodell und Farbe wählen. Rechts erscheinen die Untersetzer bzw. Hänger, die über das gewählte Ampelmodell belegt sind. Ändert sich dadurch der passende Artikel, wird er erneut zur optionalen Auswahl angeboten.
- Beide Zubehörkarten zeigen Originalbilder, Maße, Farbauswahl und „Weitere Produktinfos“. Muster, Angebot und Merkliste übernehmen die ausgewählten Varianten gemeinsam. MAK, VAA und TCA verwenden die Varianten der offiziellen TEKU-Produktseiten.
- V2 bleibt für beide Produktbereiche erreichbar. Startseite, Versionsumschalter und Zubehörlinks der Ampeln führen zu V3.
- Prüfung in Chromium: alle sechs SKU-Dialoge, Modell- und Farbwechsel, drei Listen und beide Anfrageformulare, V2-Routing und Merklisten-Erhalt, MAO-Links sowie Dialoglayout bei 390, 768 und 1440 px. Neue Bilddateien per SHA-256 geprüft.

### 03.12.2026 · Gemeinsame Anfrage und Merkliste auf allen PDPs; Ampeln MAO V3

- Neue Versionen: VCG V14, BP V7, ST V2, MAO V3 sowie MUK/MHB/SH/STG jeweils V2. Vorgänger bleiben mit ihren bisherigen Feature-Skripten erhalten; bei den neuen HTML-Archiven wurde nur der Cacheparameter des gemeinsamen Versionsumschalters aktualisiert.
- Alle acht aktuellen PDPs nutzen dieselben Listen-, Anfrage- und Merklistenmodule aus der VCG-V13-Grundlage. Anfragearten und Mengen je Artikel/Farbe, automatische Ergänzung laufender Anfragen, Erhalt von Mengen/Kontakt-/Adressentwürfen, große Merkliste und lokal gespeicherte Merklisten-Schlüssel. Kein Download und keine Speicherung von Kontaktdaten.
- Checkout übernimmt sämtliche vorgemerkten Muster und Angebote mit den tatsächlich gespeicherten Anfragearten. Derselbe Artikel in beiden Listen wird nur einmal mit beiden Arten angezeigt. Neue Artikel aktivieren keine zusätzlichen Arten bei anderen Artikeln. Änderungen nach Schritt 2 führen mit erhaltenen Eingaben zurück zur Mengenauswahl. Der Dummy-Abschluss entfernt nur abgeschlossene Vormerkungen; Merkliste und weitere offene Vormerkungen bleiben erhalten.
- MAO-Zubehörmodal: Ampel initial ausgewählt; Hänger/Untersetzer optional und initial abgewählt. Keine Hänger-Bestellnummer. Unten rechts in beiden Zubehörfeldern ein normal gesetzter 14-px-Link „Weitere Produktinfos“ zur konkreten Hänger-/Untersetzer-PDP; neuer Tab erhält die Bundle-Auswahl. Hängerlink folgt MHI 38/45. Die offene MUK-Demo-Zuordnung bleibt gekennzeichnet.
- Aktuelle Einstiege und Produktlinks führen zu den neuen Versionen; alte Versionslinks und Artikelanker bleiben nutzbar. Quellen und Produktsachwerte unverändert.
- Prüfung: alle acht aktuellen PDPs mit getrennten/gleichzeitigen Anfragearten, Ergänzung eines zweiten Artikels und erhaltenen Mengen/Kontakten im Chromium geprüft. MAO-25-Bundle mit drei Artikeln, individuelle Auswahl, vollständiger Dummy-Abschluss und erhaltene Restvormerkungen/Merkliste; Schritt-2-Rücksprung mit Adresserhalt, geschlossener Entwurf und Merklisten-Reload geprüft. MAO-Modal/Formular bei 390/768/1440 px ohne horizontalen Überlauf. Tray-Zeichnungen und Tooltip per Hover/Fokus/Klick/Escape, cm/inch und Reiterwechsel geprüft. Acht Vorgänger/Rückwechsel mit Queryparametern und Artikelankern sowie isolierten alten Feature-Modulen geprüft. JavaScript-Syntax, Archiv-/Ressourcenvergleich und Diff-Whitespace bestanden.


### 03.12.2026 · Trays ST V2: Maßzeichnung und CC-Wagen

- Unter „Technische Daten → Maße“ stehen oberhalb der Tabelle die vorhandene Tray-Maßzeichnung A/B/C und das Originalpiktogramm des CC-Wagens.
- Kleine Tooltips an „Trays pro CC-Lage“ und „Pflanztöpfe pro CC-Lage“ erklären jeweils die einzelne Ablageebene und den zugehörigen Mengenwert. Bedienbar per Hover, Fokus oder Klick; Escape und Außenklick schließen die Hilfe. Position bleibt innerhalb des sichtbaren Bereichs.
- V1 unter `st/v1.html` mit unveränderter Feature-Runtime erhalten (nur Cacheparameter des gemeinsamen Versionsumschalters erneuert). V2 lädt ausschließlich die neuen Ergänzungen `st/v2.js/css`; bisherige Runtime und Daten bleiben erhalten. Versionsumschalter führt V1/V2, behält Queryparameter und Artikelanker; aktuelle Seriensuche führt zu V2.
- Vorgabe für kommende inhaltliche/funktionale Neuerungen in AGENTS.md und Projektübergabe festgehalten: neue Version mit erhaltenem Vorgänger.

### 03.12.2026 · Greta-Abgleich in Startseite V2, Kategorie V2, VCG V13 und ST V1

- Seriensuche: weiße Scrollleiste mit marineblauen Dreieckspfeilen und abgerundetem, ziehbarem Griff nach Vorlage; Tastatur, Mausrad und Suchfilter bleiben nutzbar.
- Kategorie Rundtöpfe: Muster-/Angebotsbuttons von 40 auf 30 px Höhe reduziert (−25 %).
- VCG: SKU-Bildfläche auf 82 × 94 px vergrößert; Größenfilter mit maximal drei Reihen, vier Spalten für Durchmesser/Konizität und zwei für Volumenbereiche. Weitere vorhandene Werte lassen sich nachladen; aktive Werte bleiben sichtbar. Variantenkacheln mit passend skalierten, auf gleicher Höhe ausgerichteten Original-Siegeln ohne Überlagerungen.
- ST: gemeinsame Produkt-/Boden-Komposition aus Originalfoto und geliefertem Bodendetail, ganze Bildfläche öffnet die Produktansicht mit zusätzlicher Bodenansicht im Modal. Bodenname/Nummer optional und mangels Quelle weggelassen; Bodendetail weiterhin als Serienillustration gekennzeichnet. Maßtabelle: „A · Länge Tray in cm“, „B · Breite Tray in cm“, „C · Höhe Tray in cm“; Quelldaten und cm/inch-Umschaltung erhalten.
- Bestehende Versionsnummern aktualisiert; README, Übergabe und ST-Bildquellen gepflegt.
- Prüfung: JavaScript-Syntax und Diff-Whitespace bestanden; lokale Ressourcen der vier aktuellen Einstiege vollständig; 30 ST-Kompositionen und 31 SHA-256-Prüfsummen geprüft. Chromium: Suche per Pfeilen/Griff/Tastatur, Journey bis VCG, Größen nachladen/auswählen/einklappen/zurücksetzen, konkrete Farbwahl/Merklistenaktion, ST-Produkt-/Bodenmodal und cm/inch sowie BP-Bildfunktion geprüft. Layout in 390/768/1440 px breiten Vorschau-Frames ohne horizontalen Überlauf; Kategoriebuttons in allen drei Breiten exakt 30 px.

### 03.12.2026 · Umzug zum beruflichen GitHub-Account

- Aktuellen Stand aus `areich135/GPT` (Commit `32cc0b25e4d64f1daefea6643b0adda57893d4e4`) nach `areichpp/teku-clickdummys` übernommen, einschließlich vollständiger bisheriger Commit-Historie, aller Produktbereiche, Originalassets und Versionsarchive.
- Das neue Repository ist ab jetzt das Arbeitsziel. README und Projektübergabe verweisen auf die neuen Repository- und Pages-Adressen. Gestaltung, Versionsnummern und Laufzeitdateien bleiben unverändert.
- GitHub Pages veröffentlicht aus Branch `main`, Ordner `/ (root)`; HTTPS ist eingeschaltet. Die Website ist unter den neuen Adressen öffentlich erreichbar.
- Vollständige bisherige Git-Historie als Vorgeschichte erhalten. Einmaligen GitHub-Importablauf nach erfolgreichem Import wieder entfernt; dauerhaft bleibt die vorhandene statische Pages-Veröffentlichung.
- Prüfung: importierte Laufzeitdateien, Assets und Versionsarchive per Git-Objektvergleich identisch zum Quellstand; zehn aktuelle HTML-Einstiege mit 403 lokalen Ressourcenverweisen vorhanden. Git-Historie und Diff-Whitespace geprüft. Erfolgreiches Pages-Deployment und Live-Browserprüfung aller zehn aktuellen Bereiche sowie VCG V12/V1 und BP V1: korrekte neue URLs, keine defekten Bilder; aktuelle Bereichslinks ohne Verweise auf die alte Pages-Adresse.
- Bisheriges Repository und dessen Pages-Einstellungen nicht verändert. Browser-Merklisten werden wegen der neuen Website-Adresse nicht automatisch übernommen.


### 02.12.2026 · Korrekturen in Kategorie V2 und VCG V13

- Kategoriekacheln: „Muster anfordern“ ohne „Jetzt“.
- VCG-Filter: volle natürliche Höhe ohne eigenen Scrollbalken oder abgeschnittene Gruppen. Lange Filter scrollen mit der Seite bis zum unteren Ende und laufen danach innerhalb des SKU-Bereichs mit. Bei kurzen SKU-Listen darf der vollständig geöffnete Filter darunter hinausreichen.
- Große Merkliste: „Abbrechen“, „Musteranfrage öffnen“ und „Angebotsanfrage öffnen“ sind einheitlich 38 px hoch; der bisherige obere Abstand von „Abbrechen“ entfällt.
- Die aktuellen Versionen V2/V13 wurden aktualisiert; keine neue Version.

### 02.12.2026 · Journey: Startseite V2, Kategorie V2 und VCG V13

- Seriensuche: alle sechs Hauptkategorien, vorhandene Rundtopfserien und die weiteren Dummy-Produktbereiche ergänzt. Direkt im Feld nach Kategorie oder Serie suchen; „M-A-K“ findet MAK. Leere Treffer, Tastaturwahl und getrennte Auswahl-/Suchaktion unterstützt.
- Kategorie V2: kurze Trefferlisten laufen bis zum Filterende mit; lange Raster dürfen den Filter überragen. Jede Serienkarte erhält nebeneinander magentafarbene Muster-/Angebotsbuttons mit einer Inline-Demoanfrage und Auswahl eines vorhandenen Artikels/Farbtons.
- VCG V13: linker Filter ausgeklappt und kompakt auf Desktop/Tablet bis zum letzten SKU sticky, ohne internen Scrollbereich; lange Filter werden vollständig nach unten dargestellt. Mobil bleibt der aufgeklappte Filter oberhalb der Artikel; die kompakte Leiste läuft innerhalb der SKU-Liste mit.
- „Merkliste aufrufen“ öffnet eine große Ansicht am Formularplatz, mit Produktbildern, Farbnamen, eindeutigen Muster-/Angebotsaktionen, X und Abbrechen. V13 merkt die Artikel-/Farbschlüssel lokal im Browser, ohne JSON-Download.
- Geöffnete Anfragen übernehmen neue Artikel und Anfragearten automatisch. Mengen und Kontakt-/Adressentwürfe bleiben erhalten; Anfrageart und Mengen werden je Artikel geführt. Nach dem Dummy-Abschluss werden nur die abgeschlossenen Muster-/Angebotsvormerkungen freigegeben; Merklistenartikel bleiben erneut anfragbar.
- Startseite V1, Kategorie V1 und VCG V12 als unveränderte HTML-Einstiege erhalten; neue Funktionen liegen in eigenen V2-/V13-Dateien. Der Versionswechsel erhält Queryparameter und Artikelanker.
- Browserprüfung: Journey bis zum kombinierten Abschluss und erneuter Anfrage, Artikelergänzung in Schritt 2, Mengenvalidierung, Merkliste nach Reload, SKU-/Filter-Scrollgrenzen sowie Archivrouting. Responsive Renderprüfung bei 390/768/1440 px in Iframes; keine horizontalen Überläufe oder defekten Bilder in den geprüften Ansichten. Syntax und Diff geprüft. Details: [Journey V2/V13](docs/journey-v2-v13.md).

### 01.12.2026 · PDP-Fluchten, Proportionen und Downloadtitel korrigiert

- Alle acht aktuellen PDPs: Marketingkarte und Galerie nutzen wieder das Raster der Filter-/SKU-Ebene. Links bündig mit dem Filter, rechts bündig mit dem SKU-Rand bei eingeklapptem Filter. Der Serienkopf bleibt beim Öffnen des Filters an seiner Position; die rechten Listen wechseln wie bisher auf die schmale Leiste.
- Karten, Titelgröße und Abstand entsprechen wieder den Proportionen der gelieferten Vorlage. Beide weißen Karten sind gleich groß, gemessenes Seitenverhältnis 637:560 (≈ 1,1375:1) aus der zuletzt markierten Vorlage. Die türkise Miniaturauswahl ist rechteckig im ebenfalls gemessenen Verhältnis 180:110 (≈ 1,6364:1).
- Downloadtitel wie „TEKU Onlinekatalog 2026 deutsch“ kräftiger und lesbarer: Aeonik Bold, responsiv 20–28 px. Downloads im selben Außenraster; Empfehlungen weiterhin an der SKU-Spalte ausgerichtet.
- Prüfung in Chromium: alle acht PDPs bei elf Breiten von 320 bis 1920 px, jeweils offener/kompakter Filter; Fluchten, beide Seitenverhältnisse, Downloadtypografie und kein horizontaler Seitenüberlauf. Miniaturwechsel, aktiver Rahmen nach Tab-/Filter-/Breitenwechsel, Bilddialog und automatisches Filtereinklappen geprüft; keine JavaScript-/Assetfehler. Bei 320 px bleiben längere Marketingtexte innerhalb der festen Kartenhöhe scrollbar.

### 01.12.2026 · Serienansichten, Vorteile und Downloads

- Alle acht aktuellen Produktdetailseiten richten den Marketingtext oben aus. Die erste Produktansicht ragt über die weiße Karte. Weitere Ansichten wechseln innerhalb der Karte, das große Bild öffnet die Vergrößerung.
- VCG und ST verwenden die Serienbilder der Live-Seiten. VCG zeigt die Originalillustrationen zu den Vorteilen. Die Vorteilskacheln stehen zentriert mit höchstens zwei Kacheln je Reihe.
- Downloads und der vorhandene Empfehlungsbereich nutzen dieselben Außenkanten wie die beiden Serienkarten.

### 01.12.2026 · Startseite V1 und quadratische Serienköpfe

- [Startseite V1](https://areichpp.github.io/teku-clickdummys/startseite/?version=v1) ergänzt die Journey mit Gretas Hero, sechs Kategorieeinstiegen und gruppierter Seriensuche. „Rundtöpfe“ zeigt die gesamte Kategorie. „VCG“ plus „Suchen“ öffnet dieselbe Kategorie mit der abwählbaren Serienauswahl.
- Filter aus der Kategorie werden beim Wechsel zu VCG V12 wie bisher auf Artikelebene übernommen. Die weiteren Kategorie-Kacheln führen zu den offiziellen TEKU-Kategorien.
- Beide weißen Serienkarten sind auf allen acht aktuellen Detailseiten gleich groß und quadratisch. Der Marketingtext läuft in kleinerer Schrift, VCG ist zusätzlich gekürzt. Bei schmaler Ansicht stehen die Karten untereinander.
- In Chromium geprüft: beide Kategorieeinstiege, Tastaturbedienung der Seriensuche und Filterübergabe bis VCG 12. Die Serienkarten wurden auf allen acht Detailseiten bei neun Breiten von 320 bis 1920 px vermessen und auf Textüberlauf geprüft.

### 01.12.2026 · Kategorie V1 nach Greta und Übergang zu VCG

- 100-%-Vorlagen für Schrift, Foto- und Icon-Größen, Filter und Kartenabstände umgesetzt. Aktive Nachhaltigkeits- und Verfahrensfilter zeigen ein grünes Quadrat. Circular360, Baseline und Recyclable erhalten verankerte Tooltips. Die aktiven Maßfilter sind grün gefüllt.
- Die VCG-Karte übergibt Farbe, Nachhaltigkeit, Verfahren, Durchmesser, Volumen, Konizität und Maßeinheit an VCG V12. Der kompakte Filter markiert die Auswahl. Die SKU-Liste zeigt die passenden Artikel.
- VCG zeigt im Technikbereich eine Bildkomposition mit Multilochprofilboden IV. Produkt, Boden und Rand bleiben im Bilddialog erreichbar. VCG, ST und BP verwenden abgestimmte Maß- und Verpackungszeilen. Verpackungsdaten bestehen aus ausgeschriebenen Zeilen.
- Acht aktuelle Produktseiten zeigen feste Marketingtexte und feste Serienbilder. Die Produktbilder im technischen Dialog gehören weiterhin zum ausgewählten Artikel. [Quellen der Serienbeschreibungen](docs/PROJECT_HANDOVER.md#94-serienköpfe-und-marketingquellen).
- In Chromium geprüft: Kategorie bei 390, 768, 1440 und 1949 px, Filterübergabe und Serienköpfe aller acht Detailseiten. Bilddialoge, Maßeinheiten und Verpackungsreiter von VCG, ST und BP geprüft.

### 01.12.2026 · Kategorie Rundtöpfe V1

- Neuer GitHub-Pages-Reiter „Kategorie Rundtöpfe“. Gretas XD-Zeichenfläche liefert die Reihenfolge der Filter, das Kartenraster und die grüne Beratungskarte. „Rundtöpfe“ ist in der Kategorie-Navigation weiß gefüllt.
- 19 Serien aus der Vorlage mit Filtern für Farbe, Nachhaltigkeitskategorie, Produktionsverfahren, Durchmesser, Volumen und Konizität. Der cm/inch-Schalter rechnet die Anzeige um. Farbtreffer zeigen das belegte Originalfoto der Variante, soweit verfügbar.
- VCG öffnet den bestehenden V12-Entwurf. Weitere Serien und die übrigen Kategorien verlinken auf die TEKU-Website. [Quellen und Datenlücken](kategorie-rundtoepfe/SOURCE.md).
- In Chromium bei 390, 768 und 1440 px geprüft. Filterkombinationen, Bildwechsel, Einheiten, Zurücksetzen, Tastaturbedienung, Nachladen und Versionsnavigation getestet.

### 30.11.2026 · Ampeln V2 mit Zubehörauswahl

- Bei MAO 25 und MAO 27 öffnet „Passendes Zubehör“ einen Dialog mit MHI 38 und MHI 45. Die Ampelfarbe bestimmt die Vorauswahl. Modell oder Farbe wechseln, Originalbild, Maße und Bestellnummer prüfen und die gewünschte Kombination direkt auf die Muster-/Angebotsliste oder Merkliste setzen.
- MAO 25 zeigt MUK 25 als optionalen, gekennzeichneten Demo-Untersetzer. Die Passung zu MAO 25 ist offen. Die Ampel lässt sich gemeinsam mit dem gewählten Zubehör vormerken.
- Ampeln V1 bleibt als eigener Entwurf erreichbar. Die übrigen Produktbereiche behalten ihre Versionen und Ansichten.
- Prüfung in Chromium bei 390, 768 und 1440 px. Farb- und Modellwechsel, Übernahme ohne Duplikate, alle drei Listen, Mengenfelder je Artikel, Dialogbedienung und Versionswechsel geprüft.

### 26.11.2026 · Stockhalter und Stützgitter V1

- SH und STG ergänzen die Bereichsauswahl. Beide verwenden das Zubehörlayout, Variantenkarten, ein Rundtopf-Karussell und zeilenweise Verpackungsdaten. Varianten und Rundtöpfe sind durch die einfarbigen TEKU-Piktogramme gekennzeichnet.
- SH 17 und SH 19 zeigen je sechs Topfkacheln. Bei SH 17 sind fünf im Katalog belegt. MCI 17 ergänzt als gekennzeichnete Demo-Zuordnung die Liste. STG übernimmt neun Artikel samt Originalbildern, 44 Topfzuordnungen, Durchmesser und Höhe in cm/inch und Recyclable moosgrün von der deutschen Produktseite.

### 24.11.2026 · Vertriebsreihenfolge und Artikelauswahl bei ST und BP

- ST und BP übernehmen die empfohlenen Positionen aus der Vertriebsumfrage für die Filtergruppen und den Reiter „Maße“. Die Maßeinheit bleibt über den Filtergruppen erreichbar. Die cm/inch-Anzeige ordnet die Werte über ihre Datenfelder zu.
- Der Stellflächenrechner startet mit dem angeklickten ST- oder BP-Artikel und zeigt „Gewählter Artikel“. „Weitere Varianten“ enthält alle Artikel des jeweiligen Sortiments. Länge und Breite sind fest mit dem gewählten Artikel verknüpft. Beim Wechsel wird auch die Anzahl Töpfe beziehungsweise Pflanzen je Artikel vorbelegt, während Stellfläche und Abstand erhalten bleiben.

### 24.11.2026 · Kompakte Zubehörkarten und Artikelauswahl im Stellflächenrechner

- Hänger, Untersetzer und Ampeln: Auswahlmarkierung, Bild, Bestellnummer, Herz und Siegel liegen innerhalb responsiver Variantenkarten.
- Passende Produkte heißen „Passende Ampeln“, „Passende Untersetzer“ und „Passende Hänger“. Einzelkarten und Gruppen bis drei Produkte stehen mittig und erhalten kompakte Anfragebuttons in Kartenbreite. Die untere Produktbereichs-Linkleiste entfällt.
- VCG V12: Der Stellflächenrechner zeigt „Gewählter Artikel“ und startet mit dem angeklickten Artikel. „Weitere Varianten“ öffnet eine Auswahl aller 14 VCG-Artikel. Der Durchmesser kommt aus dem gewählten Artikel, vorerst mit den bisherigen Katalogwerten.

### 20.11.2026 · Einheitliche SKU-Maße, Filter-Icons und kurze Listen

- Maßband-Symbol in allen sechs aktuellen Bereichen als echtes Bild eingebunden. Fehlerhafte relative URL-Auflösung aus CSS-Variablen unter `/GPT/bp/`, `/st/`, `/mao/`, `/muk/` und `/mhb/` beseitigt; das Icon bleibt bei Einheitenwechsel und Filter-Neuaufbau erhalten.
- Gretas einfarbiger Farbfächer ersetzt auf den aktuellen Seiten den bunten Fächer. Originalgeometrie und Kreisrahmen bleiben erhalten; historische Seiten behalten ihr bisheriges Asset.
- MAO/MUK/Hänger: SKU-Zeilen an VCG ausgerichtet – größere Produktansichten, Titel über den Maßen, Piktogramme über Wert und separater Einheit. Hänger nutzen zwei statt drei Maßspalten. Haken-Hilfe bleibt erreichbar, Maßeinheiten und Anfrageentwürfe bleiben erhalten. Größere Hero-/Vorschaubilder ohne Veränderung der Originalfotos.
- Kurze sichtbare SKU-Listen dürfen von den rechten Angebots-, Muster-, Merklisten- und Kontaktkarten nach unten überragt werden. In diesem Zustand normaler Dokumentfluss ohne inneren Scrollbalken. Längere SKU-Listen behalten ihre Begrenzung und das bisherige Sticky-Verhalten. Größen-/Filter-/Listenänderungen werden neu vermessen.
- Aktuelle Versionsnummern und Produktdaten unverändert; betroffene Skript-/CSS-Cacheparameter aktualisiert.
- Prüfung: DOM-Funktionsprüfungen aller sechs Bereiche bestanden. Live-Browser: Maßband nach cm/inch und Filter-Neuaufbau in allen Bereichen sichtbar; einfarbiger Fächer; MAO/MUK/Hänger bei 1363 px und bei Browserzoom mit ca. 909/454/340 CSS-Pixeln kontrolliert. Keine horizontal überlaufende Seite bei den geprüften neuen SKU-Ansichten. MUK-Seitenleiste vollständig ohne inneren Scrollbalken; Ausnahme auch bei einem gefilterten MAO-Artikel sowie Rückkehr zur normalen Begrenzung nach Detailöffnung geprüft. Die zusätzlichen Breiten wurden durch Browserzoom, nicht durch eine Geräteemulation erzeugt.

### 19.11.2026 · Drei neue Kategorien V1 und einheitliche technische Bilddialoge

- Ampeln MAO, Untersetzer MUK und Hänger MHB/MHI/A als V1 in der oberen Bereichsauswahl. Originalartikel, Farbvarianten mit Bestellnummern/Zertifikaten, Maß-/Farb-/Nachhaltigkeitsfilter, cm/inch, technische Daten, Verpackungszeilen und bestehende Listen-/Anfragefunktionen integriert. Haken-Durchmesser mit Original-Icon und Infohilfe; MAO/MUK mit Rundrechner.
- Artikelbezogenes Cross-Selling aus dem TEKU-Katalog; lokale Zubehörartikel lassen sich direkt zu Mustern oder Angeboten hinzufügen. MHI 38/45 passen laut Quelle zu MAO 25/27. MUK ist nur MAK zugeordnet: MAO-Untersetzerbereich nennt diese Lücke, statt eine Passung zu erfinden. Hänger/Untersetzer über gemeinsame MAK-Zuordnungen verknüpft, stets mit benannter Ampel.
- VCG: Topf, Rand- und Bodenkreis bilden eine einzige aus Originalfotos zusammengesetzte PNG. Ganze Bildfläche öffnet die Produktansicht; nummerierte Bildunterschriften führen direkt zu Rand/Boden. Der Dialog erklärt Kronenrand und Multilochprofilboden IV kurz. Blaue Pfeile entsprechen den übrigen Galerien.
- BP/ST: identischer Bilddialog mit wechselbaren Ansichten; technische Bodenansicht als Kreis. ST behält mangels artikelgenauem Foto die ausdrücklich gekennzeichnete originale Serienillustration. Maßband-Icon bleibt auch nach Filter-Neuaufbau sichtbar. Verpackungstabellen folgen dem Zeilenmuster der Rundtöpfe.
- Quellen, Konflikte und Datenlücken in `accessories/SOURCE.md`, bereinigte Produktextrakte und 65 lokale Originalassets mit Manifest. Aktuelle VCG-/BP-/ST-Versionen und historische Dateien bleiben erhalten.
- Prüfung: Syntax, lokale Asset-/Verlinkungsprüfung und DOM-Interaktionen aller sechs Bereiche einschließlich Einheiten, Verpackung, Bilddialogen, Varianten, Listen und Anfrageentwurf. VCG-Kompositionsbild separat kontrolliert. Lokaler visueller Chromium-Start durch Laufzeitumgebung blockiert; gerenderte Responsive-Prüfung deshalb offen.

### 17.11.2026 · Gestaltung nach Greta-Vorlage für VCG V12, BP V6 und ST V1

- Beide SKU-Anfragebuttons gleichwertig magenta/weiß; Aufklapppfeile rechts neben dem Text, schlichte blaue Galerie-Pfeile, überarbeiteter cm/inch-Schalter und Lineal-Icon.
- Anfrageformular in beiden Schritten nach Screenshot: grüne Auswahl, dezente Artikelzeilen, abgerundete Eingaben, kompakte Schließen-Schaltfläche und gleiche Farben. Bestehende Validierung, eigene Mengen, Entwurf und Fortschritt bleiben erhalten.
- Dunkelblaue runde Listenicons, magentafarbene Artikelzähler; bereits als Muster/Angebot gespeicherte Varianten zeigen grün/weiße Aktionsicons auf der Merkliste. Hinzufügen und Entfernen synchronisiert alle Anzeigen.
- „weitere Artikel“ mit weißem Text und Pfeil: VCG klappt die zusätzlichen Artikel auf; BP/ST zeigen jeweils acht weitere Treffer. Sticky-Grenze berücksichtigt nur sichtbare Artikel.
- BP: vorhandene artikelbezogene Bodenfotos auch im Hero-Karussell. BP/ST unterstützen zusätzliche, ausdrücklich je Artikel zugeordnete Detailbilder (`detailImages`).
- ST: vorhandene originale Bodenillustration sowie bei ST 2840 / ST 3156 die Etikettenschlitz-Illustration in Galerie und technischen Details; bewusst als **Serienillustration** gekennzeichnet. Artikelgenaue ST-Boden-/Etikettenschlitzfotos fehlen weiterhin. Sternchen „Mit Etikettenschlitz“ nur an diesen beiden öffentlich belegten Reihen; endgültige Artikelzuordnung durch TEKU/PIM abzustimmen.
- Rundtöpfe: VCG 12 D mit „PATENT PENDING“ und „D: Niedrige Ausführung“ nach Nutzer-Screenshot. Magentafarbene Neuheiten-Markierung am Multilochprofilboden IV von VCG 11 als explizites Designbeispiel, mit Erklärung beim Anklicken. Kronenrand bleibt ohne Neuheiten-Markierung. Keine pauschale Neuheitenbehauptung; TEKU-Freigabe offen. Kurzer Impuls nur bei Hover, reduzierte Bewegung berücksichtigt.
- Prüfung: JS-Syntax, `git diff --check`, DOM-Interaktionen aller drei Bereiche (Listen, Mengen, beide Formularschritte, Datenerhalt/Fortschritt, Einheiten, Galerien, Detailzoom, weitere Artikel). Lokale visuelle Browserprüfung durch die Umgebung blockiert; keine Aussage über geprüfte Pixelgleichheit oder responsive Abstände.


### 13.11.2026 · cm/inch bei BP und ST, kompakte Mengenzeilen

- Anzuchtpaletten BP V6 und Trays ST V1 erhalten denselben 110,5 × 25,5 px großen cm/inch-Schalter wie Rundtöpfe. Kurzmaße, Maßtabellen, Maßfilter und ausgewählte Hero-Infos stellen um; BP-Zellvolumen wechselt von ml zu in³. Filter bleiben auf den Originalwerten, Rechner und Stückzahlen unverändert.
- Rundtöpfe V12, BP V6 und ST V1: kompakte Anfragezeilen mit Artikel links und Mengen rechts auf Desktop. Muster- und Angebotsmenge bleiben auch auf Mobilgeräten nebeneinander mit umbrechenden Beschriftungen und bündigen Eingaben.
- Aktuelle Versionsnummern und Archive unverändert; übrige Produktdaten und Funktionen erhalten.

### 13.11.2026 · Artikelbezogene Anfragen und Trays ST V1

- Rundtöpfe V12 und Anzuchtpaletten BP V6: Anfrageformular beginnt mit Muster-/Angebotsauswahl und kompakten Artikelzeilen ohne Fotos. Jede gespeicherte Artikel-/Farbvariante hat eigene Muster- und Angebotsmengen; nur gewählte Anfragearten aktivieren die jeweiligen Felder. Kontaktdaten folgen darunter.
- BP verwendet jetzt ebenfalls das zweistufige Formular ganz oben vor allen SKU-Zeilen, mit laufendem Fortschritt, erhaltenem Entwurf und Abschlussübersicht je Artikel.
- Kategorie „Trays / Anzuchtpaletten“ getrennt in „Anzuchtpaletten“ und „Trays“. ST V1 ergänzt 30 Originalartikel, 30 Farbvarianten/Bestellnummern, 372 Zuordnungen passender Töpfe und 69 lokale Originalassets einschließlich Piktogrammen, Zertifikaten und Vorteilsbildern.
- ST bietet Filter für Farbe, Nachhaltigkeitskategorie, Außenmaße, Töpfe pro Tray und CC-Lage; ausgeschriebene Verpackungsdaten, Rechteckrechner mit Topfzahl und passende Töpfe mit seitlichen blauen Pfeilen, maximal fünf Kacheln und einem Produktschritt je Klick.
- Originalquelle vom 13.11.2026 dokumentiert; fehlende CC-Topfzahlen bei zwei ST-Artikeln bleiben „Keine Angabe“. Archive unverändert, aktuelle VCG-/BP-Versionsnummern beibehalten.

### 12.11.2026 · V12: Anfrage an erster Position und Mengen in Schritt 1

- Rundtopf-Anfrage steht wieder als erster Bereich der SKU-Spalte, vor sämtlichen Produktzeilen – unabhängig davon, welche Artikel und Farben angefragt werden. Filter und rechte Listen bleiben an ihrer bisherigen Position. Die ausgewählten Produkte bleiben im Formular sichtbar.
- Musteranzahl und gewünschte Angebotsstückzahl zu den Anfragearten in Schritt 1 verschoben. Nur ausgewählte Mengen sind aktiv und erforderlich; Prüfung und Fortschritt berücksichtigen die Mengen bereits dort.
- Formular bleibt bei Produkt-/Filteränderungen, Detailwechseln und erneutem Öffnen mit seinen Eingaben erhalten. BP V6 bleibt unverändert.

### 10.11.2026 · V12: cm-Anzeige und sichtbarer Produktbezug

- Maßeinheiten-Schalter auf cm ↔ inch umgestellt. Metrische Längen in Kurzmaßen, Maßtabellen, Produktinfo und Durchmesserfilter stehen wieder in cm; Größe des Schalters bleibt unverändert. Volumen bleibt l bzw. in³.
- Anfrageformular öffnet direkt unter der ersten angefragten SKU. Produktzeile bleibt darüber sichtbar; weißer Pfeil mittig unter der Gruppe aus Muster-/Angebotsbutton, auch beim Einstieg aus der rechten Liste.
- Ausgewählte Artikel mit Originalbild, Produktname und gespeicherter Farbe stehen dauerhaft sichtbar im Formular statt in einer kleinen Aufklappzeile. Mehrere Artikel/Farben bleiben vollständig erkennbar.
- Eingaben, Schritt und Fortschritt bleiben beim Neuaufbau der Produktliste erhalten. Andere Details desselben Artikels blenden die Anfrage mit Datenerhalt aus. Für herausgefilterte Anfragen bleibt ein Produktkopf sichtbar; die Filterwahl wird nicht zurückgesetzt.
- V12 aktualisiert; BP V6 und archivierte Entwürfe behalten ihr bisheriges Verhalten.

### 10.11.2026 · Rundtöpfe V12: Anfrage direkt in der Seite

- mm-/inch-Schalter in Breite und Höhe um 15 % verkleinert. Volumeneinheit in³ (Kubikzoll) und Faktor 0,016387064 l je in³ anhand NIST Handbook 44, Appendix C geprüft; Umrechnung unverändert.
- Zweistufiges Anfrageformular als weißer Bereich vor den SKU-Zeilen, in derselben Spalte. Filter und rechte Listen behalten ihre Platzierung. Klicks außerhalb und Escape schließen das Formular nicht.
- Muster-/Angebotsauswahl in Schritt 1 verschoben. Gültige Pflichtfelder erhöhen den Fortschritt laufend von 0 auf 50 % bzw. von 50 auf 100 %; vorbelegte Werte erzeugen keinen anfänglichen Fortschritt.
- X und Abbrechen blenden die Anfrage aus; erneutes Öffnen erhält Schritt und Eingaben bis zum Neuladen. Filter-/Listenaktionen entfernen den Entwurf nicht. Abschluss bleibt eine Simulation direkt in der Seite.
- V11 mit eigenständigen Laufzeitdateien und Assets archiviert. BP V6 behält das bisherige Modal und Formularverhalten.

### 10.11.2026 · Rundtöpfe V11: Maßeinheit

- Neue Filtergruppe „Maßeinheit“ vor Farbe, mit magentafarbenem mm-/inch-Schalter nach bereitgestellter KAPSTO-Vorlage und Zugang über die kompakte Filterleiste.
- Durchmesser und Höhe in Kurzmaßen, Maßtabelle und Produktinfo wechseln zwischen mm und inch. Volumen bleibt metrisch in Litern und wechselt bei inch zu Kubikzoll (in³); Durchmesser- und Volumenfilter zeigen dieselben Einheiten.
- Umrechnung immer aus den unveränderten Originalwerten (cm/Liter), auf höchstens zwei Nachkommastellen. Filterauswahl, offene Bereiche, Listen und Tray-Position bleiben beim Umschalten erhalten.
- Sprachunabhängig verfügbar; Zahlenformat folgt der Dokumentsprache. Der vorhandene Click-Dummy enthält weiterhin die deutsche Sprachfassung.
- V10 einschließlich eigenständiger Laufzeitdateien und Assets archiviert. BP bleibt V6.

### 05.11.2026 · Zweistufige Anfrage VCG V10 / BP V6

- Anfrage-Modale nach Vorlage in zwei Schritte aufgeteilt: Kontaktdaten sowie Firmen-/Lieferadresse mit Anfrageart und Mengen.
- Anrede, Vor-/Nachname, Funktion, Telefon sowie vollständige Adressfelder ergänzt; Umsatzsteuer-ID bleibt ein Pflichtfeld. Firmenzusatz und Bundesland/Region sind optional.
- Geschäftskunden-Abfrage entfernt. Muster und Angebot bleiben gemeinsam auswählbar; Eingaben bleiben beim Zurückgehen erhalten und werden pro Schritt geprüft.
- Breites responsives Modal mit runden Eingabefeldern, Fortschritt 0/50/100 % und erreichbarer Aktionsleiste. Der Anfrageabschluss bleibt simuliert.

### 05.11.2026 · Pfeilgestaltung VCG V10

- Pfeile bei „Passende Trays“ als schlichte blaue Winkel ohne Kreisrahmen gemäß Screenshot angepasst; Klickfläche und Navigation bleiben erhalten.

### 05.11.2026 · Neue Entwürfe VCG V10 / BP V6

- Linker Filter bleibt in beiden Zuständen am Anfang der SKU-Liste und scrollt mit der Seite weg. Rechte volle und kompakte Listen behalten ihr bisheriges Mitlaufen bis zum letzten SKU.
- Rundtöpfe „Passende Trays“: maximal fünf sichtbare Produkte, blaue Pfeile links/rechts neben den Produkten, exakt ein Produktschritt pro Klick. Pfeile an den Enden deaktiviert.
- Fortschrittsbalken füllt sich von links gemäß dem bereits sichtbaren Produktanteil. Ein einzelnes bzw. vollständig sichtbares Sortiment ergibt einen vollen Balken und deaktivierte Pfeile.
- Der untere Empfehlungsblock einschließlich Überschrift fluchtet mit der SKU-Spalte, auch bei Filter- und Breitenwechsel.
- VCG V9 und BP V5 sind mit ihren eigenen Laufzeitdateien und Assets archiviert.

### 05.11.2026 · Scrollverhalten V9 / BP V5

- Linker Filter läuft auf Desktop eingeklappt und aufgeklappt mit; lange Filter bleiben innerhalb der verfügbaren Höhe scrollbar.
- Filter sowie volle und kompakte rechte Anfrageleiste stoppen exakt am Ende der angezeigten SKUs. Die Grenze aktualisiert sich nach Filter- und Detailänderungen.
- Auf schmalen Ansichten läuft die kompakte Filterleiste mit; die mobilen Schnellzugriffe bleiben auf den sichtbaren SKU-Bereich begrenzt.

### 05.11.2026 · Rundtöpfe V9 / BP V5 aktualisiert

- „Details“ heißt in beiden Produktbereichen „Varianten“, auch im geöffneten BP-Bereich.
- Gemeinsames Anfrageformular: Muster und Angebot gleichzeitig auswählbar, mit getrennten Mengen; die gewählten Farbvarianten aus der rechten Liste bleiben erhalten.
- Pflichtbestätigung „Ich bin Geschäftskunde“ und Pflichtfeld „Umsatzsteuer-ID“ ergänzt. Mindestens eine Anfrageart muss gewählt sein.
- BP: „Muster anfordern“ jetzt als magentafarbener Primärbutton analog zu Rundtöpfen.

### 30.10.2026 · Rundtöpfe V9 / BP V5

- „Weitere technische Daten“ heißt in beiden Bereichen „Technische Daten“.
- Stellflächenrechner: Wechsel der runden Verbände bzw. der BP-Ausrichtungen in einer Sekunde animiert; reduzierte Bewegung wird berücksichtigt. Rechenlogik und CTA zum Öffnen bleiben erhalten.
- Kompakte Listenleiste bei offenem Filter: neben den Varianten, mit demselben Rasterabstand und Sticky-Begrenzung auf den Variantenbereich.
- Rundtöpfe „Passende Trays“: mittige Pfeile und ein bis fünf mitwandernde Punkte; auch längere Listen sind vollständig erreichbar.
- VCG V8 und BP V4 samt Laufzeitdateien und Assets vor der Änderung als eigene Archivstände gesichert.

## Stellflächenrechner V7

- [Zum Rechner-CTA von VCG 11](https://areichpp.github.io/teku-clickdummys/?version=v7&calculator=3)
- [Wiederverwendbarer Code](space-calculator/)
- [Einbindung, Formeln, Quellen und Prüfungen](docs/calculator-v7.md)
- Rechenprüfung: `node --test tests/space-engine.test.cjs`

Die neue Komponente besteht aus einer unabhängigen Rechenlogik und einem Custom Element. Der konkrete Klickdummy-Adapter bindet sie in die Produktdetailseite ein. Die Word-Formel ist die Grundlage; geometrische Randkorrekturen und Unterschiede zum umfangreicheren Excel-Makro sind dokumentiert.

## Beschreibung der bisherigen VCG-Basis

Eigenständiger interaktiver Nachbau des Adobe-XD-Entwurfs, Seite 20. Kein Zugriff auf das Pöppelmann-Repository oder Backend erforderlich.

Designgrundlage: Adobe-XD-Entwurf, Seite 20.

Produkte, Abmessungen, Original-Farbabbildungen, Verpackungszahlen, passende Trays und Downloads stammen von:
https://www.poeppelmann.com/de/teku/produkte/vcg-rundtoepfe-und-container-5-

Abruf: 6. Oktober 2026.

## Verhalten

- Anfangsansicht: Volumen 0,5–0,99 l und Tiefgezogen. Farbvorschau ton/grau ohne aktiven Farbfilter. Der weiße Informationsbereich bleibt wie in der XD-Vorlage zunächst frei und zeigt nach Artikelauswahl die Produktdaten.
- Farben, Durchmesser, Volumen, Produktionsverfahren und Konizität sind auswählbar. Andere Größen derselben Serie erscheinen separat unter „Weitere Artikel der Serie“.
- 12 Original-Farbabbildungen sind vorhanden. Hellgrün/grau, Baseline anthrazit und Recyclable transparent sind im XD-Entwurf angelegt, auf der aktuellen VCG-Seite aber nicht verfügbar: hierfür erscheint ein expliziter Leerzustand.
- Die beiden Boden-/Randansichten sind Originalfotos in ton/grau und werden nicht künstlich umgefärbt. Ihre Bildbezeichnungen geben dies an.
- Artikelgrößen, Farbverfügbarkeit, Verpackungszahlen und Tray-Zuordnungen stammen aus der tatsächlichen Produktseite; die Platzhalterzahlen der XD-Vorlage wurden nicht als Produktdaten verwendet.
- Muster- und Angebotsformulare simulieren den Ablauf; es gibt keine Übertragung, keine Speicherung und keine echte Bestellung.
- Merkzettel gilt nur für die laufende Sitzung. Der Stellflächenrechner ist eine vereinfachte Modellrechnung.
- Downloads und Empfehlungen öffnen die echte Produktwebsite; der Dummy erstellt keine weiteren Produktseiten.

Die Dateien im Repository-Stamm sind ohne Build mit GitHub Pages veröffentlichbar (Branch `main`, Ordner `/ (root)`). Alle Bilder, Schriften und Interface-Dateien sind lokal enthalten; PDF-Downloads und externe Produktlinks verbleiben auf der Originalwebsite.


## Entwurfsversionen

- **V1:** ursprünglicher Click-Dummy vor den Änderungen vom 6. Oktober 2026. HTML, CSS, JavaScript, Daten und Bilder sind als eigener Stand in `versions/v1` gesichert; lediglich der gemeinsame Versionsumschalter ist ergänzt.
- **V2:** Standardansicht im Repository-Stamm mit SVG-Filtericons, schmaler eingeklappter Filterleiste, an den Hero-Kästen ausgerichtetem Katalog und Bilddialog für Front, Boden und Rand.
- Umschalten über die Auswahl oben links. Direkte Einstiege: `?version=v1` bzw. `?version=v2`.
- Der Farbfächer verwendet die Original-SVG von Pöppelmann, mit den Farben aus der Referenz. Durchmesser und Volumen basieren auf den Original-Topfpiktogrammen. Recycling, Produktionsverfahren, Konizität und das Auf-/Zuklappen wurden als SVGs anhand der gelieferten Screenshots nachgezeichnet.
- Boden-/Randbilder bleiben Originalfotos in Circular ton/grau; die gewählte Farbe gilt für die Frontansicht.
