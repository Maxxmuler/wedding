# Maxmuler & Oishi — Wedding Invitation Website

A bilingual (বাংলা / English) Christian wedding invitation website for
**Maxmuler Sarkar Sunam & Clara Roy Oishi**.

| Event | Date | Time (Bangladesh, UTC+6) | Venue |
|---|---|---|---|
| Holy Matrimony (পবিত্র বিবাহ খ্রিষ্টযাগ) | Monday, 28 December 2026 | 10:00 AM | St. Mary's Catholic Church, Mujgunni, Khalishpur, Khulna |
| Bou Bhat & Reception (বৌভাত ও প্রীতিভোজ) | Tuesday, 29 December 2026 | 2:00 PM | Groom's Residence, Dhangmari, Dacope, Khulna |

The site is plain HTML, CSS and JavaScript. It has no build step, no framework and
no paid backend, so any free static host can serve it.

---

## Project structure

```
wedding-invitation/
├── index.html              ← all page markup + SVG ornaments
├── css/style.css           ← design system, layouts, animations, print/PDF styles
├── js/
│   ├── config.js           ← ★ EVERYTHING YOU MAY NEED TO EDIT (maps, times, contact)
│   ├── language.js         ← Bangla/English dictionary + language switcher
│   ├── countdown.js        ← live countdowns (wedding + Bou Bhat)
│   ├── calendar.js         ← Google Calendar links + .ics file generator
│   ├── sharing.js          ← Web Share, WhatsApp, Facebook, copy link/text
│   ├── pdf.js              ← print-ready A4 invitation → "Save as PDF"
│   └── main.js             ← opener, navigation, dialogs, toasts, animations
├── assets/
│   ├── images/couple.jpg   ← the ONLY photograph on the site
├── README.md
└── .gitignore
```

## Run it locally

Opening `index.html` by double-clicking works for most things. A local web server
behaves more like the real site, which matters for copying to the clipboard.

```powershell
cd wedding-invitation
npx serve .        # or:  python -m http.server 8080
```

Then open the address it prints, for example http://localhost:3000.

---

## Common changes

### 1. Replace the couple photograph
Replace `assets/images/couple.jpg` with the new photo, and keep the same file name.
- Portrait orientation works best (about 2:3). The arch frame crops toward the top-centre.
- Keep the file under about 400 KB (export at around 1200 px tall, JPEG quality 80).
- If the image is missing, the site shows a tasteful vector placeholder. It never shows
  a stock photo.
- **Policy:** the site must contain only this one photograph. Do not add more `<img>` tags.

### 2. Update Google Maps links
In `js/config.js`, under `events.wedding` and `events.reception`:
- `mapUrl` is used by the "Open in Google Maps" buttons. It is currently set to the
  share links that were provided.
- `directionsUrl` is used by the "Get Directions" buttons. It currently points to the
  same pinned place, and Google Maps offers the **Directions** button there. For a
  direct route link, use:
  `https://www.google.com/maps/dir/?api=1&destination=LAT,LNG`
  Copy `LAT,LNG` from the pin in Google Maps; don't guess them.
- `locationEn` is the address text written into calendar entries.

### 3. Change times or calendar durations
In `js/config.js`, `events.*.start` is local Dhaka time, and `durationMinutes` sets the
end time written into Google Calendar and `.ics` files. The wedding is currently
10:00–13:00 and the Bou Bhat 14:00–18:00. `calendarReminders` sets the alerts:
1 day and 2 hours before. If you change a time, also update the visible text in
`js/language.js` (keys such as `ev.reception.time`, `loc.when2`, `share.message`).

### 4. Set the public URL
After you deploy, put the final address in `siteUrl` in `js/config.js`. Share messages,
calendar descriptions and Facebook sharing then always use the public link, even when
someone opens a preview URL.

---

## Deployment

### Netlify (easiest)
1. Go to https://app.netlify.com/drop.
2. Drag the whole `wedding-invitation` folder onto the page.
3. The site is live within seconds. Under *Site configuration → Change site name* you can
   pick something like `maxmuler-oishi`.
4. Put the final URL into `siteUrl` in `js/config.js` and drag the folder again to update.

### GitHub Pages
1. Create a new public repository, for example `wedding`.
2. Upload the contents of `wedding-invitation/` so that `index.html` is at the repository
   root. You can use *Add file → Upload files* or git:
   ```powershell
   git init
   git add .
   git commit -m "Wedding invitation"
   git branch -M main
   git remote add origin https://github.com/USERNAME/wedding.git
   git push -u origin main
   ```
3. Go to *Settings → Pages → Build and deployment*, choose *Deploy from a branch*, pick
   `main` and `/ (root)`, then save.
4. After about a minute the site is at `https://USERNAME.github.io/wedding/`. Put that
   URL into `siteUrl`.

---

## Features at a glance
- Opening screen with an animated "door" reveal.
- Full Bangla ⇄ English switching without reloading. The choice is saved in
  `localStorage`, and Bangla mode uses Bengali numerals.
- Live countdowns to the wedding (28 Dec, 10:00 AM BST) and the Bou Bhat
  (29 Dec, 2:00 PM BST), with messages once each event starts and ends.
- Google Calendar links, one `.ics` file per event or both together (Asia/Dhaka VTIMEZONE,
  reminders), and step-by-step help for Android, iPhone and desktop.
- Google Maps "Open" and "Get Directions" for both venues.
- Sharing through the native share sheet, WhatsApp, Facebook, copy link and copy
  invitation text, in both languages.
- Printable A4 PDF invitation in Bangla, English or both, built from vector ornaments
  only.
- Accessibility: semantic HTML, skip link, keyboard-friendly dialogs and menu, labelled
  controls, `prefers-reduced-motion` support and AA-contrast text colours.

## Editing text
Every visible word lives in `js/language.js`, in a `bn` block and an `en` block with
matching keys. If you edit one language, edit the other too. A missing key logs a
warning in the browser console.
