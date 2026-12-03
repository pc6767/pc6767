# Prajwal & Tanvi · Wedding Invitation (Marathi + English)

Open `index.html` in any browser to view it. It is a plain static site (HTML/CSS/JS), so it can be hosted anywhere: Netlify (drag & drop this folder), GitHub Pages, Vercel, or your current pc6767.online hosting.

## Add photos (just drop files with these names into `images/`)

| File name | Where it shows | Best shape |
|---|---|---|
| `couple-hero.jpg` | Big arch photo at the top | Portrait (3:4) |
| `groom.jpg` | Groom card (Prajwal) | Portrait |
| `bride.jpg` | Bride card (Tanvi) | Portrait |
| `engagement.jpg` | "Engagement done" section | Portrait (4:5) |
| `engagement-1.jpg` … `engagement-4.jpg` | Engagement moments row | 1 is landscape, 2–4 portrait |
| `lake-1.jpg` … `lake-4.jpg` | Pre-wedding polaroids (lake) | Portrait |
| `share-preview.jpg` | Preview image when the link is shared on WhatsApp | 1200×630 |

Until a photo is added, a soft placeholder with the file name is shown. Keep photos under ~400 KB each (e.g. compress at squoosh.app) so the site loads fast on phones.
To add more photos, copy one `<figure>` line in that section of `index.html` and change the number. In the engagement row, `--ar` is the photo's width ÷ height.

## Music
The background song is set to **Aaj Sajeya**. Save your own copy of the song as `music/aaj-sajeya.mp3` (exact name).
To start from a later part of the song, set `musicStartAt` (seconds) in `js/config.js`.
If the file is missing, a soft built-in shehnai + tanpura tune plays instead. Guests can pause with the round button (bottom right).

## Edit details
Open `js/config.js` to change:
- RSVP WhatsApp number (`rsvpWhatsApp`, e.g. `"919876543210"`)
- Contact people & phone numbers (`contacts`)
- Parents' names under the invitation (`parents`)
- Dates/times, venue and map search text

## Features
Opening doors with gold seal · marigold toran · falling petals · tap names to shower akshata · English / मराठी / both toggle ·
Engagement done (06 Dec 2025) with "days since" counter and journey timeline · live countdown to 27 Dec 2026, 6:48 PM ·
event cards with Google / Apple calendar buttons · Google map · WhatsApp RSVP · photo lightbox · mobile friendly.
