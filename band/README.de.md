# Flora Falls: Anleitung für die Website

[English version](README.md)

- **Testseite:** https://ibpk-berlin.de/band/
- **Offizielle Website:** https://www.florafallsmusic.com

Alles für diese Website liegt in diesem Ordner. Sie benutzt keine Dateien von PlanKubik und kann deshalb jederzeit umziehen.

## Was liegt wo?

```
index.html     Alle Texte, Termine und Links
style.css      Aussehen: Farben, Schriften, Abstände
images/        Logo, Plakat und Zeichnungen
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

## Was ändere ich wo?

In `index.html` steht über jedem Abschnitt eine Überschrift, auf Englisch, zum Beispiel `===== GIGS =====`.

| Ich möchte ändern | Abschnitt in `index.html` |
|---|---|
| Name der Tour und Termine | GIGS |
| Zitat | QUOTE AND PROFILES |
| Links zu Spotify, Instagram und so weiter | QUOTE AND PROFILES **und** CONTACT, sie stehen zweimal da |
| Album und weitere Musik | MUSIC |
| Produkte | SHOP |
| Video-Link | VIDEOS |
| Text über die Band | ABOUT |
| Presselinks | MEDIA |
| E-Mail und Newsletter | CONTACT |

Farben stehen ganz oben in `style.css` unter COLOURS.

## Beispiele

### Ein Konzert eintragen

Ein Konzert ist eine Zeile. Kopiere eine vorhandene und ändere sie.

Mit Tickets:

```html
<li><time>5 March</time> <span>Oodies Cafe</span> <b>Bundaberg</b> <a href="https://...">Tickets</a></li>
```

Ohne Tickets:

```html
<li><time>6 March</time> <span>Coondoo Folk Club</span> <b>Gympie</b></li>
```

- `time` ist das Datum auf Englisch, `span` der Ort, `b` die Stadt.
- **Das Plakat ändert sich von selbst mit.** Auch den Namen der Tour übernimmt es aus der Überschrift.
- Auf dem Plakat ist Platz für etwa 24 Termine.

### Einen Link ändern

Ändere nur die Adresse zwischen den Anführungszeichen hinter `href=`:

```html
<a href="https://florafalls.bandcamp.com/">
```

### Ein echtes Bild einsetzen

1. Öffne den Ordner `images`, tippe auf **Add file** und dann **Upload files**. Benenne das Bild ohne Leerzeichen und Umlaute, zum Beispiel `cover.jpg`.
2. Ändere in `index.html` den Dateinamen, zum Beispiel `images/album.svg` in `images/cover.jpg`.

Das Albumbild kommt zweimal vor: bei MUSIC und bei SHOP.

### Das echte Tourplakat einsetzen

Auf dem echten Plakat stehen Name und Termine schon drauf. Ändere deshalb im Abschnitt GIGS nur diese zwei Zeilen:

- Bei `images/poster.svg` den Dateinamen ändern, zum Beispiel in `images/plakat.jpg`.
- Bei `<div class="poster">` das Wort `image-only` ergänzen: `<div class="poster image-only">`. Dann verschwindet der Text über dem Bild.

### Eine Farbe ändern

Ändere oben in `style.css` den Wert, zum Beispiel `--sky: #d9eefa;`. Erhöhe danach in `index.html` die Zahl hier um 1, sonst zeigen Handys noch das alte Aussehen:

```html
<link rel="stylesheet" href="style.css?v=8">
```

## Wenn etwas kaputt ist

Öffne die Datei und tippe auf **History**. Dort findest du jede alte Version und kannst ihren Inhalt zurückkopieren. Meistens fehlt nur eine spitze Klammer oder ein Teil wie `</li>`.

## Umzug zur eigenen Domain

1. Den **Inhalt** dieses Ordners in ein eigenes GitHub-Projekt legen.
2. In `index.html` ganz unten die drei Links unter FOOTER ersetzen. Sie führen noch zu PlanKubik. Die Website braucht ein **eigenes Impressum** und einen eigenen Datenschutztext.
3. Oben die Zeile mit `class="note"` und die Zeile mit `noindex` löschen.
4. Im Titel `(test version)` löschen.
5. Erst wenn alles fertig ist, die Domain umstellen. Bis dahin bei Wix nichts kündigen.

**Vorher klären:** Beide Bandmitglieder sind einverstanden, und alle Fotos dürfen benutzt werden.
