# Flora Falls: Anleitung für die Website

[English version](README.md)

- **Testseite:** https://ibpk-berlin.de/band/ und auf Deutsch https://ibpk-berlin.de/band/de/
- **Offizielle Website:** https://www.florafallsmusic.com

Alles für diese Website liegt in diesem Ordner. Sie benutzt keine Dateien von PlanKubik und kann deshalb jederzeit umziehen.

## Was liegt wo?

```
index.html     Englische Seite: alle Texte, Termine und Links
de/index.html  Deutsche Seite: alle Texte, Termine und Links
style.css      Aussehen beider Seiten: Farben, Schriften, Abstände
script.js      Menü, vergangene Termine und Player für beide Seiten
images/        Logo, Plakat und Fotos
icons/         Zeichen für Spotify, Instagram und so weiter
fonts/         Schriftdateien und ihre Lizenz
README.md      Anleitung auf Englisch
README.de.md   Diese Anleitung
```

## So änderst du etwas am Handy

1. Öffne die Datei, meistens `index.html`.
2. Tippe auf den **Stift**.
3. Ändere den Text **zwischen** den spitzen Klammern.
4. Tippe auf **Commit changes** und bestätige.
5. Warte ein paar Minuten und lade die Website neu.

## Zwei Sprachen

Beide Seiten sind gleich aufgebaut und haben dieselben Abschnitte. **Ändere Termine, Links und Texte immer in beiden Dateien.** In der deutschen Datei steht vor Bildern `../`, zum Beispiel `../images/poster.webp`. Das bedeutet: einen Ordner höher.

Die Pressezitate auf der deutschen Seite sind noch englisch. Ersetze sie durch die deutschen Originale und lösche dann `lang="en"` und den Hinweis darunter.

## Was ändere ich wo?

In `index.html` steht über jedem Abschnitt eine Überschrift, auf Englisch, zum Beispiel `===== GIGS =====`.

| Ich möchte ändern | Abschnitt in `index.html` |
|---|---|
| Name der Tour und Termine | GIGS |
| Zitat | QUOTE AND PROFILES |
| Links zu Spotify, Instagram und so weiter | QUOTE AND PROFILES **und** CONTACT, sie stehen zweimal da |
| Album und weitere Musik | MUSIC |
| Produkte | SHOP |
| Video von Radio Fritz | LIVE VIDEO |
| Musikvideo | VIDEOS |
| Text und Fotos der Band | ABOUT |
| Pressezitate und Presselinks | MEDIA |
| E-Mail und Newsletter | CONTACT |

Farben stehen ganz oben in `style.css` unter COLOURS.

## Beispiele

### Ein Konzert eintragen

Ein Konzert ist eine Zeile. Kopiere eine vorhandene und ändere sie.

Mit Tickets:

```html
<li><time datetime="2027-03-05">5 March</time> <span>Oodies Cafe</span> <b>Bundaberg</b> <a href="https://...">Tickets</a></li>
```

Ohne Tickets:

```html
<li><time datetime="2027-03-06">6 March</time> <span>Coondoo Folk Club</span> <b>Gympie</b></li>
```

- `time` ist das Datum, auf Englisch `5 March`, auf Deutsch `5. März`. `span` ist der Ort, `b` die Stadt.
- `datetime` ist der letzte Tag als Jahr-Monat-Tag. **Am Tag danach verschwindet das Konzert von selbst.**
- Sind alle Konzerte vorbei, steht statt Liste und Plakat ein kurzer Hinweis da.

### Einen Link ändern

Ändere nur die Adresse zwischen den Anführungszeichen hinter `href=`:

```html
<a href="https://florafalls.bandcamp.com/">
```

### Ein Bild oder das Tourplakat ändern

1. Öffne den Ordner `images`, tippe auf **Add file** und dann **Upload files**. Benenne das Bild ohne Leerzeichen und Umlaute, zum Beispiel `poster-2028.jpg`.
2. Ändere in `index.html` den Dateinamen, zum Beispiel `images/poster.webp` in `images/poster-2028.jpg`.

Die Termine auf dem Plakat gehören zum Bild. Ändere bei einer neuen Tour deshalb beides, Plakat und Konzertliste.

Große Fotos machen die Seite langsam. Etwa 1000 Pixel Breite reichen.

### Das Video oder das Album ändern

Beide haben zwei Adressen in derselben Zeile:

- `href` ist der normale Link.
- `data-embed` ist der Player. Tausche darin nur die Kennung aus.

```html
https://www.youtube.com/watch?v=_kQjck82Me0
                                ^^^^^^^^^^^ das ist die Kennung
```

### Eine Farbe ändern

Ändere oben in `style.css` den Wert, zum Beispiel `--sky: #d9eefa;`. Erhöhe danach in beiden `index.html` die Zahl hier um 1, sonst zeigen Handys noch das alte Aussehen:

```html
<link rel="stylesheet" href="style.css?v=11">
```

## Wenn etwas kaputt ist

Öffne die Datei und tippe auf **History**. Dort findest du jede alte Version und kannst ihren Inhalt zurückkopieren. Meistens fehlt nur eine spitze Klammer oder ein Teil wie `</li>`.

## Umzug zur eigenen Domain

1. Den **Inhalt** dieses Ordners in ein eigenes GitHub-Projekt legen.
2. In beiden `index.html` ganz unten die drei Links unter FOOTER ersetzen. Sie führen noch zu PlanKubik. Die Website braucht ein **eigenes Impressum** und einen eigenen Datenschutztext.
3. Oben in beiden Dateien die Adressen bei `og:url` und `og:image` (Vorschau bei WhatsApp) und bei `hreflang` (beide Sprachen gehören zusammen) ändern.
4. Oben die Zeile mit `class="note"` und die Zeile mit `noindex` löschen.
5. In den Titeln `(test version)` und `(Testversion)` löschen.
6. Erst wenn alles fertig ist, die Domain umstellen. Bis dahin bei Wix nichts kündigen.

**Vorher klären:** Beide Bandmitglieder sind einverstanden, und alle Fotos dürfen benutzt werden. Die Fotos sind von Viktoria Byt und Jeremy Knowles, ihre Namen müssen auf der Seite stehen bleiben.
