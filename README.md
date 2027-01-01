# PlanKubik: Anleitung für meine Website

- **Website:** https://ibpk-berlin.de
- **Auf Englisch:** https://ibpk-berlin.de/en/
- **Flora Falls** ist eine eigene Website im Ordner `band` und hat eine eigene Anleitung: [Deutsch](band/README.de.md) oder [Englisch](band/README.md).

Jede Änderung, die du hier speicherst, ist nach wenigen Minuten online.

## Was liegt wo?

```
index.html                  Startseite: fast alle Texte
projekte.html               Seite mit den Projekten
en/index.html               Startseite auf Englisch
en/projects.html            Seite mit den Projekten auf Englisch
impressum.html              Impressum
datenschutz.html            Datenschutz
404.html                    Erscheint, wenn es eine Adresse nicht gibt
style.css                   Aussehen beider Sprachen: Farben, Schriftgrößen, Abstände
menue.js                    Klappmenü am Handy, für beide Sprachen
einstellungen.js            Frühere Projekte ein- oder ausblenden
hell-dunkel.js              Knopf für den Dunkelmodus (Mond und Sonne)

bilder/haus.svg             Zeichnung mit dem fließenden Strom
bilder/musterprojekt.svg    Zeichnung vom ersten Musterprojekt
bilder/musterprojekt-….svg  Zeichnungen der beiden anderen Musterprojekte
bilder/projekte/            Zeichnungen der früheren Projekte, für beide Sprachen
bilder/vorschau.jpg         Bild, das beim Verschicken des Links erscheint
bilder/vorschau-en.jpg      Dasselbe auf Englisch
bilder/logo.png             Logo

schriften/                  Schrift Barlow, frei nutzbar
band/                       Website von Flora Falls, getrennt von allem anderen
CNAME                       Verbindung zur Domain, nicht ändern
README.md                   Diese Anleitung
```

## So änderst du etwas am Handy

1. Tippe oben in der Dateiliste auf die Datei, zum Beispiel `index.html`.
2. Tippe auf den **Stift**.
3. Ändere den Text.
4. Tippe auf **Commit changes** und bestätige.
5. Warte ein paar Minuten und lade die Website neu.

**Die wichtigste Regel:** Ändere nur den Text **zwischen** den spitzen Klammern.

```html
<h2>Wofür wir planen</h2>
    ^^^^^^^^^^^^^^^^ nur das hier ändern
```

## Zwei Sprachen

Jede Sprache hat eigene Texte. **Änderst du etwas auf Deutsch, ändere es auch auf Englisch.**

| Deutsch | Englisch |
|---|---|
| `index.html` | `en/index.html` |
| `projekte.html` | `en/projects.html` |

- Beide Dateien sind gleich aufgebaut, die Abschnitte haben dieselben Überschriften.
- In den englischen Dateien steht vor Bildern `../`, zum Beispiel `../bilder/max.jpg`. Das bedeutet: einen Ordner höher.
- Impressum und Datenschutz gibt es nur auf Deutsch.

## Was ändere ich wo?

Über jedem Abschnitt steht eine Überschrift, zum Beispiel `===== LEISTUNGEN`. Die Tabelle nennt die deutschen Dateien. Auf Englisch findest du dieselben Abschnitte in `en/index.html` und `en/projects.html`.

| Ich möchte ändern | Datei | Abschnitt |
|---|---|---|
| Große Überschrift und Einleitung | `index.html` | START |
| Leistungen und ihre Erklärungen | `index.html` | LEISTUNGEN |
| Einzelne Pakete und Regel für Ladepunkte | `index.html` | LEISTUNGEN, darin PAKETE |
| Gebäudearten und bisherige Erfahrung | `index.html` | GEBÄUDE |
| Unsere Stärken | `index.html` | WAS UNS AUSMACHT |
| Leistungsphasen | `index.html` | ABLAUF |
| Kurzer Text zum Projekt | `index.html` | PROJEKT |
| Frühere Projekte | `projekte.html` | FRÜHERE PROJEKTE |
| Frühere Projekte ein- oder ausblenden | `einstellungen.js` | EINSTELLUNG |
| Die drei Musterprojekte | `projekte.html` | MUSTERPROJEKTE |
| Namen und Fotos | `index.html` | TEAM |
| Abschnitt für neue Mitarbeiter | `index.html` | MITARBEITEN |
| Häufige Fragen | `index.html` | FRAGEN |
| E-Mail, Telefon, Adresse | `index.html` | KONTAKT |
| Link zu Flora Falls ganz unten | `index.html` | LINK ZUR BAND |
| Menü und Hinweis ganz oben | `index.html` **und** `projekte.html` | MENÜ |
| Text beim Verschicken des Links | `index.html` **und** `projekte.html` | KOPF, Zeilen mit `og:` |
| Rechtliche Angaben | `impressum.html` und `datenschutz.html` | gelbe Stellen mit `<mark>` |
| Farben der Website, hell und dunkel | `style.css` | FARBEN |
| Farben und Animation vom Haus | `bilder/haus.svg` | ganz oben, dort erklärt |

## Beispiele

### Eine Leistung ergänzen

Zwischen `<b>` und `</b>` steht der Name, dahinter die Erklärung. Kopiere eine ganze Zeile und ändere beides. Die Punkte stehen in der Reihenfolge der DIN 276:

```html
<li><b>Beleuchtung</b> Innen, außen und für den Notfall</li>
```

### Eine Frage ergänzen

Kopiere alles von `<details>` bis `</details>` und füge es darunter ein:

```html
<details>
  <summary>Hier steht die Frage?</summary>
  <p>Hier steht die Antwort.</p>
</details>
```

### Frühere Projekte ein- oder ausblenden

In `einstellungen.js` steht `const fruehereProjekteZeigen = true`. Schreibe `false` statt `true`, dann verschwinden sie auf Deutsch und Englisch, zusammen mit den Links auf den Startseiten. Die Einleitung der Projektseite ändert sich mit.

Die Texte stehen dann trotzdem noch im Code und sind dort lesbar. Darf etwas gar nicht genannt werden, lösche es ganz.

### Ein früheres Projekt ergänzen oder löschen

Im Abschnitt FRÜHERE PROJEKTE in `projekte.html` stehen vier Gruppen. Jedes Projekt ist ein Block von `<article>` bis `</article>`:

```html
<article>
  <img src="bilder/projekte/bahnhof-umland.svg" width="550" height="475" alt="Was auf dem Bild zu sehen ist">
  <h4>Name des Projekts</h4>
  <p>Was gemacht wurde</p>
  <p><small>Aufgabe, Leistungsphasen, Jahre</small></p>
</article>
```

Zum Löschen entfernst du den ganzen Block, zum Ergänzen kopierst du einen. Der Satz ganz oben sagt, dass die Arbeit in einem anderen Büro war und nicht bei PlanKubik. Er muss stehen bleiben. Echte Namen, Orte und Bauherren nennen wir dort nicht, auch nicht in Bildtexten und Dateinamen.

`&shy;` in langen Wörtern erlaubt einen Trennstrich, wenn das Wort am Handy nicht in die Zeile passt. Sonst sieht man es nicht.

### Ein eigenes Projekt ergänzen

Kopiere im Abschnitt MUSTERPROJEKTE alles von `<article>` bis `</article>` und füge es darunter ein. Lösche in der Kopie die Zeile mit „Musterprojekt, frei erfunden“.

### Ein Teamfoto einsetzen

1. Lade das Foto in den Ordner `bilder` hoch: **Add file**, dann **Upload files**. Benenne es ohne Leerzeichen und Umlaute, zum Beispiel `max.jpg`.
2. Ersetze in `index.html` die Zeile `<div class="foto">Foto</div>` durch:

```html
<img class="foto" src="bilder/max.jpg" alt="Max Mustermann">
```

### E-Mail oder Telefon ändern

Im Abschnitt KONTAKT steht die E-Mail **dreimal**: im Knopf „Projekt anfragen“, im Link und sichtbar. Ein viertes Mal steht sie im Abschnitt MITARBEITEN im Knopf. Das Telefon steht **zweimal**: im Link und sichtbar. Ändere alle Stellen.

```html
<a class="knopf" href="mailto:info@example.com?subject=Projektanfrage">Projekt anfragen</a>
<a class="knopf telefon" href="tel:+493023125000">030&nbsp;23125&nbsp;000&nbsp;anrufen</a>
<a href="mailto:info@example.com">info@example.com</a>
```

- Hinter `tel:` steht die Nummer ohne Leerzeichen, mit `+49` statt der ersten Null.
- `&nbsp;` ist ein Leerzeichen, an dem die Zeile nicht umbricht.

### Eine Farbe ändern

Ganz oben in `style.css` steht zum Beispiel `--strom: #f0a020;`. Ändere nur den Wert hinter dem Doppelpunkt. Die Farbe ändert sich dann überall, nur im Haus nicht: Dessen Farben stehen in `bilder/haus.svg`. Farbwerte findest du, wenn du nach „Color Picker“ suchst.

Die Wörter im Haus, zum Beispiel „Netzwerk“, sind gezeichnet und lassen sich nicht einfach umschreiben.

Darunter stehen bei `.dunkel` die Farben für den Dunkelmodus. Was dort nicht steht, ist in beiden gleich, zum Beispiel das Orange. Sieh dir nach jeder Änderung beide Ansichten an.

**Danach wichtig:** Erhöhe in allen sieben HTML-Dateien, auch in den beiden im Ordner `en`, die Zahl hinter `style.css?v=` um 1. Bei `bilder/haus.svg` machst du dasselbe hinter `haus.svg?v=` in beiden `index.html`. Sonst zeigen Handys noch die alte Fassung.

### Den Dunkelmodus wieder entfernen

1. Lösche in allen sieben HTML-Dateien die Zeile mit `hell-dunkel.js`.
2. Lösche in `index.html`, `projekte.html` und den beiden englischen Dateien die Zeile mit `class="farbwechsel"`.

Die Website ist dann immer hell. Der Rest darf stehen bleiben, er stört nicht.

### Das Vorschaubild ändern

Ersetze `bilder/vorschau.jpg` und `bilder/vorschau-en.jpg` durch je ein Bild mit 1200 × 630 Pixeln. WhatsApp und andere merken sich die alte Vorschau oft eine Weile.

## Wenn etwas kaputt ist

Es geht nichts verloren, GitHub merkt sich jede Version.

1. Öffne die Datei und tippe auf **History**.
2. Öffne die letzte Version, die noch funktioniert hat, und kopiere ihren Inhalt.
3. Öffne die Datei neu, tippe auf den Stift, ersetze alles und speichere.

Häufige Ursachen:

- Eine spitze Klammer `<` oder `>` wurde mitgelöscht.
- Ein Teil wie `</li>` oder `</p>` am Ende fehlt.
- Der Dateiname eines Bildes ist anders geschrieben. Groß und klein zählt.

## Frühere Varianten

Zum Vergleichen gab es drei Varianten. Variante 2 ist jetzt die Website. Die beiden anderen kannst du dir im [alten Stand](https://github.com/KukasLee/webseiten-entwurf-ingenieurburo-elektrotechnik/tree/eec873c) noch ansehen: Variante 1 liegt dort ganz oben, Variante 3 im Ordner `variante-3`.

## Bevor es richtig losgeht

Alles immer in beiden Sprachen:

- [ ] Impressum und Datenschutz ausfüllen und prüfen lassen. Im Impressum den Abschnitt „Hinweis“ löschen, dort steht noch, dass es nur eine Idee ist
- [ ] Team und Kontakt ausfüllen
- [ ] Musterprojekte ersetzen oder löschen, auf der Startseite und der Projektseite
- [ ] Abschnitt MITARBEITEN: echte Stellen eintragen oder den Abschnitt löschen
- [ ] Beim früheren Büro und den Auftraggebern klären, welche früheren Projekte genannt werden dürfen
- [ ] Regel für Ladepunkte im Abschnitt PAKETE prüfen, das Gesetz dazu heißt GEIG
- [ ] Leistungen, Stärken und Antworten auf die Fragen fachlich prüfen, auch das Englisch
- [ ] Hinweis ganz oben und „(Entwurf)“ oder „(draft)“ in den `og:`-Zeilen löschen
- [ ] Link zu Flora Falls löschen
- [ ] In allen HTML-Dateien außer `404.html` und dem Ordner `band` die Zeile mit `noindex` löschen, damit Google die Website findet

**Achtung:** Dieses Projekt ist öffentlich. Auch gelöschte Texte bleiben in alten Versionen sichtbar. Schreib nie Passwörter oder private Daten hinein.
