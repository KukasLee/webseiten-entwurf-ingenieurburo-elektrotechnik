# PlanKubik: Entwurf der Website

Online unter https://ibpk-berlin.de. Jede gespeicherte Änderung ist nach wenigen Minuten dort zu sehen.

## Welche Datei macht was?

| Datei | Inhalt |
|---|---|
| `index.html` | Texte der Startseite |
| `impressum.html`, `datenschutz.html` | Rechtliche Seiten, gelbe Stellen noch ausfüllen |
| `style.css` | Aussehen: Farben, Schriftgrößen, Abstände |
| `gebaeude.svg`, `logo.png` | Bilder |
| `CNAME` | Verbindet die Seite mit der Domain, bitte nicht ändern |
| `band/` | Eigene Testseite für Flora Falls, unabhängig vom Rest |

## Häufige Änderungen

- **Text ändern:** In `index.html` nur den Text zwischen `>` und `<` ändern.
- **Farbe ändern:** Ganz oben in `style.css`. Die Farbe ändert sich dann überall.
- **Nach jeder Änderung an `style.css`:** In den HTML-Dateien die Zahl bei `style.css?v=...` um 1 erhöhen. Sonst zeigen Handys noch das alte Design.
- **Konzert ändern:** In `band/index.html` unter `KONZERTE` eine Zeile ändern, das Plakat passt sich an.

## Vor dem echten Start

- Impressum, Datenschutz, Team und Kontakt ausfüllen
- In den HTML-Dateien die Zeile mit `noindex` löschen, damit Google die Seite findet
- Den hellblauen Hinweis oben und den Gruß unten entfernen
