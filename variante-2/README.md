# Anleitung für Variante 2

**Website:** https://ibpk-berlin.de/variante-2/

Wie du am Handy etwas änderst, steht Schritt für Schritt in der [Hauptanleitung](../README.md#so-änderst-du-etwas-am-handy). Hier steht, **wo** du in Variante 2 was findest.

## Was liegt wo?

```
index.html                  Startseite: fast alle Texte
projekte.html               Seite mit den Projekten
style.css                   Aussehen: Farben, Schriftgrößen, Abstände
menue.js                    Klappmenü am Handy

bilder/haus.svg             Zeichnung mit dem fließenden Strom
bilder/musterprojekt.svg    Zeichnung vom Musterprojekt
bilder/vorschau.jpg         Bild, das beim Verschicken des Links erscheint
bilder/logo.png             Logo

schriften/                  Schrift Barlow, frei nutzbar
```

Impressum und Datenschutz liegen eine Ebene höher und gelten für alle Varianten.

## Was ändere ich wo?

Über jedem Abschnitt steht eine Überschrift, zum Beispiel `===== LEISTUNGEN =====`.

| Ich möchte ändern | Datei | Abschnitt |
|---|---|---|
| Große Überschrift und Einleitung | `index.html` | START |
| Leistungen und ihre Erklärungen | `index.html` | LEISTUNGEN |
| Gebäudearten und bisherige Erfahrung | `index.html` | GEBÄUDE |
| Unsere Stärken | `index.html` | WAS UNS AUSMACHT |
| Leistungsphasen | `index.html` | ABLAUF |
| Kurzer Text zum Projekt | `index.html` | PROJEKT |
| Ganze Projektgeschichte | `projekte.html` | EIN PROJEKT |
| Namen und Fotos | `index.html` | TEAM |
| Häufige Fragen | `index.html` | FRAGEN |
| E-Mail, Telefon, Adresse | `index.html` | KONTAKT |
| Link zu Flora Falls ganz unten | `index.html` | LINK ZUR BAND |
| Menü und Hinweis ganz oben | `index.html` **und** `projekte.html` | MENÜ |
| Text beim Verschicken des Links | `index.html` **und** `projekte.html` | KOPF, Zeilen mit `og:` |
| Farben der Website | `style.css` | FARBEN |
| Farben und Animation vom Haus | `bilder/haus.svg` | ganz oben, dort erklärt |

## Beispiele

### Eine Leistung ergänzen

Zwischen `<b>` und `</b>` steht der Name, dahinter die Erklärung. Kopiere eine ganze Zeile und ändere beides:

```html
<li><b>Beleuchtung</b> Licht für innen und außen, auch für den Notfall</li>
```

### Eine Frage ergänzen

Kopiere alles von `<details>` bis `</details>` und füge es darunter ein:

```html
<details>
  <summary>Hier steht die Frage?</summary>
  <p>Hier steht die Antwort.</p>
</details>
```

### Ein Projekt ergänzen

Kopiere in `projekte.html` alles von `<article>` bis `</article>` und füge es darunter ein. Bei einem echten Projekt löschst du die Zeile mit „Musterprojekt, frei erfunden“.

### Ein Teamfoto einsetzen

1. Lade das Foto in den Ordner `variante-2/bilder` hoch, zum Beispiel als `max.jpg`.
2. Ersetze in `index.html` die Zeile `<div class="foto">Foto</div>` durch:

```html
<img class="foto" src="bilder/max.jpg" alt="Max Mustermann">
```

### Das Aussehen ändern

Nach jeder Änderung an `style.css` erhöhst du in `index.html` und `projekte.html` die Zahl hinter `style.css?v=` um 1. Bei `bilder/haus.svg` machst du dasselbe hinter `haus.svg?v=` in `index.html`. Sonst zeigen Handys noch die alte Fassung.

### Das Vorschaubild ändern

Ersetze `bilder/vorschau.jpg` durch ein Bild mit 1200 × 630 Pixeln. WhatsApp und andere merken sich die alte Vorschau oft eine Weile.

## Bevor es richtig losgeht

- [ ] Team und Kontakt ausfüllen
- [ ] Musterprojekt ersetzen oder löschen, in `index.html` und `projekte.html`
- [ ] Erklärungen der Leistungen und Antworten auf die Fragen fachlich prüfen
- [ ] Hinweis ganz oben, „(Variante 2)“ im Titel und „(Entwurf)“ in den `og:`-Zeilen löschen
- [ ] Link zu Flora Falls löschen
- [ ] In beiden Dateien die Zeile mit `noindex` löschen, damit Google die Website findet
