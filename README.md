# PlanKubik: Anleitung für meine Website

- **Website:** https://ibpk-berlin.de
- **Flora Falls** ist eine eigene Website im Ordner `band` und hat eine eigene Anleitung: [Deutsch](band/README.de.md) oder [Englisch](band/README.md).

Jede Änderung, die du hier speicherst, ist nach wenigen Minuten online.

## Was liegt wo?

```
index.html          Startseite: alle Texte
impressum.html      Impressum
datenschutz.html    Datenschutz
style.css           Aussehen: Farben, Schriftgrößen, Abstände
bilder/             Logo und Zeichnung vom Gebäude
CNAME               Verbindung zur Domain, nicht ändern
README.md           Diese Anleitung

variante-2/         Zweite Fassung der Website zum Vergleichen
variante-3/         Dritte Fassung, wie Variante 2, aber mit Klappmenü

band/               Website von Flora Falls, getrennt von allem anderen
```

## Drei Varianten

- **Variante 1** ist die Hauptseite: https://ibpk-berlin.de
- **Variante 2** hat dieselben Texte, sieht aber anders aus: https://ibpk-berlin.de/variante-2/
- **Variante 3** sieht aus wie Variante 2, das Menü steckt aber auch am Computer hinter drei Strichen: https://ibpk-berlin.de/variante-3/

Alle verlinken oben aufeinander. Varianten 2 und 3 haben eigene Dateien in den Ordnern `variante-2` und `variante-3`. Wenn du einen Text änderst, ändere ihn in allen dreien, solange ihr noch vergleicht. Impressum und Datenschutz benutzen alle gemeinsam.

In den Varianten 2 und 3 gibt es zusätzlich eine eigene Seite für Projekte: `projekte.html`. Dort steht ein **Musterprojekt**. Es ist frei erfunden und so gekennzeichnet. Ersetze es vor dem Start durch ein echtes Projekt oder lösche es. Ein weiteres Projekt fügst du ein, indem du dort alles von `<article>` bis `</article>` kopierst.

Das Menü steht in `index.html` und `projekte.html`, ändere immer beide.

Die Zeichnung mit dem fließenden Strom ist `bilder/haus.svg`. Farben und Animation stehen dort ganz oben und sind erklärt.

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

## Was ändere ich wo?

In `index.html` steht über jedem Abschnitt eine Überschrift, zum Beispiel `===== LEISTUNGEN =====`.

| Ich möchte ändern | Datei | Abschnitt |
|---|---|---|
| Große Überschrift und Einleitung | `index.html` | START |
| Leistungen | `index.html` | LEISTUNGEN |
| Gebäudearten und bisherige Erfahrung | `index.html` | GEBÄUDE |
| Unsere Stärken | `index.html` | WAS UNS AUSMACHT |
| Leistungsphasen | `index.html` | ABLAUF |
| Namen und Fotos | `index.html` | TEAM |
| E-Mail, Telefon, Adresse | `index.html` | KONTAKT |
| Hellblauer Hinweis ganz oben | `index.html` | über MENÜ, Zeile mit `class="hinweis"` |
| Gruß und Knopf ganz unten | `index.html` | Gruß |
| Rechtliche Angaben | `impressum.html` und `datenschutz.html` | gelbe Stellen mit `<mark>` |
| Farben | `style.css` | FARBEN, ganz oben |

## Beispiele

### Einen Punkt in einer Liste ergänzen

Kopiere eine ganze Zeile, füge sie darunter ein und ändere den Text:

```html
<li>Beleuchtung</li>
<li>Notbeleuchtung</li>
```

### E-Mail oder Telefon ändern

Beides steht **zweimal** in der Zeile: einmal für den Link und einmal sichtbar. Ändere beide Stellen.

```html
<a href="mailto:info@example.com">info@example.com</a>
<a href="tel:+493023125000">030&nbsp;23125&nbsp;000</a>
```

- Hinter `tel:` steht die Nummer ohne Leerzeichen, mit `+49` statt der ersten Null.
- `&nbsp;` ist ein Leerzeichen, an dem die Zeile nicht umbricht.

### Ein Teamfoto einsetzen

1. Öffne den Ordner `bilder`, tippe auf **Add file** und dann **Upload files**. Benenne das Foto ohne Leerzeichen und Umlaute, zum Beispiel `max.jpg`.
2. Ersetze in `index.html` diese Zeile:

```html
<div class="foto">Foto</div>
```

durch diese:

```html
<img class="foto" src="bilder/max.jpg" alt="Max Mustermann">
```

### Eine Farbe ändern

Ganz oben in `style.css` steht zum Beispiel `--blau: #1e3a8a;`. Ändere nur den Wert hinter dem Doppelpunkt. Die Farbe ändert sich dann überall. Farbwerte findest du, wenn du nach „Color Picker“ suchst.

**Danach wichtig:** Erhöhe in `index.html`, `impressum.html` und `datenschutz.html` die Zahl in dieser Zeile um 1. Sonst zeigen Handys noch das alte Aussehen.

```html
<link rel="stylesheet" href="style.css?v=6">
```

## Wenn etwas kaputt ist

Es geht nichts verloren, GitHub merkt sich jede Version.

1. Öffne die Datei und tippe auf **History**.
2. Öffne die letzte Version, die noch funktioniert hat, und kopiere ihren Inhalt.
3. Öffne die Datei neu, tippe auf den Stift, ersetze alles und speichere.

Häufige Ursachen:

- Eine spitze Klammer `<` oder `>` wurde mitgelöscht.
- Ein Teil wie `</li>` oder `</p>` am Ende fehlt.
- Der Dateiname eines Bildes ist anders geschrieben. Groß und klein zählt.

## Bevor es richtig losgeht

- [ ] Impressum und Datenschutz ausfüllen und prüfen lassen
- [ ] Team und Kontakt ausfüllen
- [ ] Musterprojekt in den Varianten 2 und 3 ersetzen oder löschen
- [ ] Klären, welche früheren Projekte genannt werden dürfen
- [ ] Hellblauen Hinweis oben und Gruß unten löschen
- [ ] In allen drei HTML-Dateien die Zeile mit `noindex` löschen, damit Google die Website findet

**Achtung:** Dieses Projekt ist öffentlich. Auch gelöschte Texte bleiben in alten Versionen sichtbar. Schreib nie Passwörter oder private Daten hinein.
