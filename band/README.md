# Flora Falls: how to edit the website

[Deutsche Version](README.de.md)

- **Test site:** https://ibpk-berlin.de/band/ and in German https://ibpk-berlin.de/band/de/
- **Official website:** https://www.florafallsmusic.com

Everything for this website is in this folder. It uses no files from PlanKubik, so it can move at any time.

## What is where?

```
index.html     English page: all texts, gigs and links
de/index.html  German page: all texts, gigs and links
style.css      The look of both pages: colours, fonts, spacing
script.js      Menu, past gigs and players for both pages
images/        Logo, poster and photos
icons/         Icons for Spotify, Instagram and so on
fonts/         Font files and their license
README.md      This guide
README.de.md   This guide in German
```

## How to change something on your phone

1. Open the file, usually `index.html`.
2. Tap the **pencil**.
3. Change the text **between** the angle brackets.
4. Tap **Commit changes** and confirm.
5. Wait a few minutes, then reload the website.

```html
<h2>Brea and Dom</h2>
    ^^^^^^^^^^^^ only change this
```

## Two languages

Both pages are built the same way and have the same sections. **Always change gigs, links and texts in both files.** In the German file, pictures start with `../`, for example `../images/poster.webp`. That means: one folder up.

The press quotes are in English on both pages, just like on florafallsmusic.com.

## What do I change where?

In both `index.html` files, every section starts with a heading such as `===== GIGS =====`.

| I want to change | Section in `index.html` |
|---|---|
| Tour name and gigs | GIGS |
| Quote | QUOTE AND PROFILES |
| Links to Spotify, Instagram and so on | QUOTE AND PROFILES **and** CONTACT, they appear twice |
| Album and more music | MUSIC |
| Products | SHOP |
| Radio Fritz video | LIVE VIDEO |
| Music video | VIDEOS |
| Text and photos of the band | ABOUT |
| Press quotes and links | MEDIA |
| Email and mailing list | CONTACT |

Colours are at the top of `style.css` under COLOURS.

## Examples

### Add a gig

One gig is one line. Copy an existing one and change it.

With tickets:

```html
<li><time datetime="2027-03-05">5 March</time> <span>Oodies Cafe</span> <b>Bundaberg</b> <a href="https://...">Tickets</a></li>
```

Without tickets:

```html
<li><time datetime="2027-03-06">6 March</time> <span>Coondoo Folk Club</span> <b>Gympie</b></li>
```

- `time` is the date, `span` the venue and `b` the city. On the German page, the date is written like this: `5. März`.
- `datetime` is the last day of the gig as year-month-day. **The gig disappears by itself the day after.**
- When all gigs are over, the page shows a short note instead of the list and the poster.

### Change a link

Only change the address between the quotation marks after `href=`:

```html
<a href="https://florafalls.bandcamp.com/">
```

### Change a picture or the tour poster

1. Open the `images` folder, tap **Add file**, then **Upload files**. Use a file name without spaces or special characters, for example `poster-2028.jpg`.
2. In both `index.html` files, change the file name, for example `poster.webp` to `poster-2028.jpg`. Leave the part before it as it is.

The dates on the poster are part of the picture. So for a new tour, change both the poster and the gig list.

Large photos make the page slow. About 1000 pixels wide is enough.

### Change the video or the album

Each one has two addresses in the same line. Change both, on both pages:

- `href` is the normal link.
- `data-embed` is the player. Only replace the ID in it.

```html
https://www.youtube.com/watch?v=_kQjck82Me0
                                ^^^^^^^^^^^ this is the ID
```

### Change a colour

At the top of `style.css`, change the value, for example `--sky: #d9eefa;`. Then raise this number by 1 in both `index.html` files. Otherwise phones keep showing the old look:

```html
<link rel="stylesheet" href="style.css?v=13">
```

## If something breaks

Open the file and tap **History**. You will find every old version there and can copy its content back. Usually only an angle bracket or a part such as `</li>` is missing.

## Moving to your own domain

1. Put the **contents** of this folder into a separate GitHub project.
2. In both `index.html` files, replace the three links under FOOTER. They still lead to PlanKubik. The website needs its **own Impressum** (legal notice) and its own privacy policy.
3. At the top of both files, change the addresses at `og:url` and `og:image` (preview on WhatsApp) and at `hreflang` (both languages belong together).
4. Delete the line with `class="note"` and the line with `noindex` near the top.
5. Remove `(test version)` and `(Testversion)` from the titles.
6. Switch the domain only when everything is ready. Do not cancel anything at Wix until then.

**Check first:** both band members agree, and you are allowed to use all the photos. The photographers are Viktoria Byt and Jeremy Knowles, their names must stay on the page.
