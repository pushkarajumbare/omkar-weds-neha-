# Omkar Weds Neha — Digital Wedding Invitation

A premium, animated, bilingual (**English & मराठी**) digital wedding invitation website for **Omkar Ghugare & Neha Pokharkar** (**Tuesday, 2 February 2027 · Latur, Maharashtra, India**).

Every section, animation, calendar export, share action, gallery lightbox, RSVP workflow, and music player is already built and ready. To personalize the invitation with real photographs and final family details, you only need to update **one configuration file** and drop media files into the prepared folders below.

---

## Quick Start

```bash
npm install
npm run dev      # Start local dev server at http://localhost:5173
npm run build    # Type-check and build production files into dist/
npm run preview  # Preview the production build locally
```

---

## Where to Edit Wedding Information

Open **[`src/config/weddingConfig.ts`](src/config/weddingConfig.ts)**.

Every editable field lives inside `weddingConfig`:

| Field | What it controls |
|---|---|
| `brand.ceremonyStartTime24` / `ceremonyEndTime24` | Exact 24-hour IST times (e.g. `"18:31"`). Updates the countdown target, ceremony section, and `.ics`/Google Calendar exports automatically. |
| `brand.muhurat` / `brand.timingNote` | Auspicious muhurat and additional timing notes in English & Marathi. |
| `heroShowcase` | Optional 3 arched showcase photos in the Hero section. |
| `couple.groom` / `couple.bride` | Portraits (`photo`), optional `description`, and optional `familyLine` for Omkar Ghugare and Neha Pokharkar. |
| `invitationMessage` | Editable cordial invitation paragraphs and host sign-off in English & Marathi. |
| `families.groom` / `families.bride` | Parents' names, residence, intro message, family photo, and family `members` array. |
| `story` | Couple journey milestones (`dateLabel`, `title`, `description`, `photos`). The section stays automatically hidden until at least one milestone is added. |
| `gallery` | Gallery photos (`src`, `category`, `title`, `caption`, `orientation`). Categories supported: `couple`, `groom`, `bride`, `family`, `prewedding`, `engagement`, `memories`. |
| `events` | Wedding events (`wedding`, `haldi`, `mehendi`, `reception`, `other`). Set `confirmed: true` and provide `date: "YYYY-MM-DD"` to make an event visible. |
| `venue` | Venue `name`, `addressLine`, `postalCode`, `coordinates` (`{ lat, lng }`), `googleMapsUrl`, `googleMapsEmbedUrl`, and `directionsNote`. |
| `rsvp` | `contactName`, `whatsappNumber` (digits with country code, e.g. `"919876543210"`), `phoneDisplay`, `email`, optional `endpointUrl`, and `deadlineISO`. |
| `music` | Audio file path (`src: '/audio/wedding-music.mp3'`), `startOnOpen`, and `volume`. |
| `optionalPolaroids` | Up to 2 keepsake polaroid photos shown gracefully above the closing message. |

> **All empty fields (`""` or `[]`) stay hidden gracefully** — no unfinished placeholders, fake addresses, or fake phone numbers are ever shown to guests.

---

## Where to Place Photographs & Audio

Place optimized images (JPG/WebP, ideally under 500 KB each) and your music file inside `public/`:

| Folder | Suggested Filenames | Config Path |
|---|---|---|
| `public/images/groom/` | `omkar.jpg` | `'/images/groom/omkar.jpg'` |
| `public/images/bride/` | `neha.jpg` | `'/images/bride/neha.jpg'` |
| `public/images/couple/` | `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`, `couple-1.jpg` | `'/images/couple/couple-1.jpg'` |
| `public/images/family/` | `ghugare-family.jpg`, `pokharkar-family.jpg` | `'/images/family/ghugare-family.jpg'` |
| `public/images/prewedding/` | `prewedding-1.jpg`, ... | `'/images/prewedding/prewedding-1.jpg'` |
| `public/images/engagement/` | `engagement-1.jpg`, ... | `'/images/engagement/engagement-1.jpg'` |
| `public/images/events/` | `haldi.jpg`, `mehendi.jpg`, `reception.jpg` | `'/images/events/haldi.jpg'` |
| `public/images/gallery/` | `memory-1.jpg`, ... | `'/images/gallery/memory-1.jpg'` |
| `public/audio/` | `wedding-music.mp3` | `'/audio/wedding-music.mp3'` |

---

## Editing Translations

All UI labels, button text, calendar descriptions, share messages, and Marathi translations live in a single dictionary:

- **[`src/i18n/translations.ts`](src/i18n/translations.ts)**

Marathi text automatically uses **Noto Serif Devanagari** & **Noto Sans Devanagari** for crisp, elegant rendering across desktop and mobile devices.

---

## Features Included

- Animated envelope-opening welcome screen with wax seal, floating rose/jasmine petals, and instant language switch
- Interactive golden foil Save the Date scratch card with accessible one-tap reveal and petal burst
- Live countdown targeting **2 February 2027 (Asia/Kolkata IST)** with smooth digit transitions and post-date handling
- Full **English ↔ मराठी** language switcher preserved across navigation and page reloads
- Calendar export supporting both **Google Calendar** and downloadable **`.ics` files** (date-only all-day until exact time is set)
- Native **Share Invitation** & per-event sharing with clipboard fallback
- Couple & Family introductions, configurable Our Story timeline, and responsive Photo Gallery with high-contrast swipeable Lightbox
- Confirmed Wedding Events timeline and Venue / Google Maps integration ready for real coordinates
- RSVP form with WhatsApp integration or custom POST endpoint (activates automatically once real contact details are provided)
- Accessible floating background music control (play/pause & mute, never autoplays without user interaction)
- Full `prefers-reduced-motion` support and responsive mobile-first layout
