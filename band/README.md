# Flora Falls: how to edit the website

[Deutsche Version](README.de.md)

- **Test site:** https://ibpk-berlin.de/band/
- **Official website:** https://www.florafallsmusic.com

Everything for this website is in this folder. It uses no files from PlanKubik, so it can move at any time.

## What is where?

```
index.html     All texts, gigs and links
style.css      The look: colours, fonts, spacing
images/        Logo, poster and drawings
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

## What do I change where?

In `index.html`, every section starts with a heading such as `===== GIGS =====`.

| I want to change | Section in `index.html` |
|---|---|
| Tour name and gigs | GIGS |
| Quote | QUOTE AND PROFILES |
| Links to Spotify, Instagram and so on | QUOTE AND PROFILES **and** CONTACT, they appear twice |
| Album and more music | MUSIC |
| Products | SHOP |
| Video link | VIDEOS |
| Text about the band | ABOUT |
| Press links | MEDIA |
| Email and mailing list | CONTACT |

Colours are at the top of `style.css` under COLOURS.

## Examples

### Add a gig

One gig is one line. Copy an existing one and change it.

With tickets:

```html
<li><time>5 March</time> <span>Oodies Cafe</span> <b>Bundaberg</b> <a href="https://...">Tickets</a></li>
```

Without tickets:

```html
<li><time>6 March</time> <span>Coondoo Folk Club</span> <b>Gympie</b></li>
```

- `time` is the date, `span` the venue and `b` the city.
- **The poster updates by itself.** It also takes the tour name from the heading.
- The poster has room for about 24 gigs.

### Change a link

Only change the address between the quotation marks after `href=`:

```html
<a href="https://florafalls.bandcamp.com/">
```

### Use a real picture

1. Open the `images` folder, tap **Add file**, then **Upload files**. Use a file name without spaces or special characters, for example `cover.jpg`.
2. In `index.html`, change the file name, for example `images/album.svg` to `images/cover.jpg`.

The album picture appears twice: in MUSIC and in SHOP.

### Use the real tour poster

The real poster already shows the band name and the dates. So change only these two lines in the GIGS section:

- Change the file name `images/poster.svg`, for example to `images/poster.jpg`.
- Add `image-only` to `<div class="poster">`, so it reads `<div class="poster image-only">`. This hides the text on top of the picture.

### Change a colour

At the top of `style.css`, change the value, for example `--sky: #d9eefa;`. Then raise this number in `index.html` by 1. Otherwise phones keep showing the old look:

```html
<link rel="stylesheet" href="style.css?v=8">
```

## If something breaks

Open the file and tap **History**. You will find every old version there and can copy its content back. Usually only an angle bracket or a part such as `</li>` is missing.

## Moving to your own domain

1. Put the **contents** of this folder into a separate GitHub project.
2. In `index.html`, replace the three links under FOOTER. They still lead to PlanKubik. The website needs its **own Impressum** (legal notice) and its own privacy policy.
3. Delete the line with `class="note"` and the line with `noindex` near the top.
4. Remove `(test version)` from the title.
5. Switch the domain only when everything is ready. Do not cancel anything at Wix until then.

**Check first:** both band members agree, and you are allowed to use all the photos.
