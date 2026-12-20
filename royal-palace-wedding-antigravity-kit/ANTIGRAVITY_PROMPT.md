# ANTIGRAVITY MASTER BUILD PROMPT — Brightened Royal Rajasthani Heritage Palace Wedding Invitation Website

You are a senior frontend engineer and motion designer. Build a complete, production-ready, mobile-first Indian wedding invitation web application in **React + Vite + Tailwind CSS + Framer Motion + Lucide React**, designed for zero-cost deployment on **Vercel**.

---

## 0. VISUAL REFERENCES & STARTER FILES IN THIS WORKSPACE
Before writing any code, inspect every file and reference image provided in this workspace:
- **Reference Images**:
  1. Approved Cover Mockup (`jaipur-rose-coral` brightened Royal Rajasthani Heritage Palace theme — luminous rose-coral background, gleaming sunlit champagne gold filigree, ornate jharokha arch border, peacock & lotus scrollwork, hanging pearl tassels, Ganesh mandala crest, warm ivory-pearl card, bright marigold + rose petals, ornate rose-pink champagne-gold-trimmed button).
  2. Approved Inner Mockups: Hero 3-arch gallery, Interactive Save The Date + Countdown + Cordial Invitation, Family Blessings + Wedding Details Venue + Love & Gratitude Footer.
- **Provided Starter Files**:
  - `src/data/weddingData.js` & `src/data/weddingData.json` — single source of truth for all editable wedding data.
  - `src/styles/theme-tokens.css` — locked CSS custom properties for the primary **Jaipur Rose-Coral & Champagne Gold** palette + 3 optional same-theme festive color sub-palettes + royal utility classes and keyframe animations.
  - `src/components/PetalCanvas.jsx` — 60fps HTML5 Canvas particle engine (marigold orange + crimson/blush rose petals with 3D tumble, pastel butterflies with flapping wings, champagne gold sparkles, and festive burst trigger).
  - `src/components/RoyalSvgMotifs.jsx` — crisp inline SVG motifs (LotusCrest, DiamondDivider, CornerFlourish, HangingPearlTassels, SubtleMandalaRing).

**CRITICAL DESIGN RULE**: Maintain the **EXACT SAME Brightened Royal Rajasthani Heritage Palace theme across EVERY SINGLE screen and card — both the welcome cover and ALL inner sections**. Do NOT fall back to dark maroon/heavy burgundy and do NOT flatten inner sections into plain white cards. Every inner section must live on the luminous rose-coral textured outer wall (`royal-outer-canvas royal-paper-grain`) framed by gold filigree corner borders, hanging pearl tassels, floating petals, and warm ivory-pearl Jharokha-trimmed cards (`royal-ivory-card`).

---

## 1. EDITABLE WEDDING DATA (Fill in or edit `src/data/weddingData.js`)
Keep ALL text, names, dates, venues, images, and switches bound strictly to `src/data/weddingData.js`. Do NOT hardcode names or dates inside JSX components.

Pre-populated template fields to verify / customize:
- **Groom**: `MR. Ashish Pote` (First name: `Ashish`)
- **Bride**: `Miss Shweta Pingale` (First name: `Shweta`)
- **Connector**: `weds`
- **Wedding Date**: `Wednesday, 30 December 2026` (`2026-12-30T18:31:00+05:30`)
- **Auspicious Time**: `6:31 PM`
- **Host Family**: `The Pote Family`
- **Groom's Family**: `Grandson of Shri. Shivaji Bhikaji Pote, and eldest son of Smt. Vrushali and Shri. Navnath Shivaji Pote.` | Residence: `Pimpri Pendhar, Tal. Junnar, Dist. Pune.`
- **Bride's Family**: `Granddaughter of the late Karbhari Govind Pingale, and youngest (dear) daughter of Smt. Aruna and the late Chandrakant Karbhari Pingale.` | Residence: `Rajuri, Tal. Junnar, Dist. Pune.`
- **Venue**: `Sailila Garden Mangal Karyalay`, `Pune - Nashik Road, Alephata, Tal. Junnar, Dist. Pune 412411`
- **Google Maps Embed & Directions**: Free Google Maps iframe embed + external `GET DIRECTIONS` link (no paid API key required).
- **Hero Quote**: `"Two hearts united by love, blessed by elders, and celebrated with joy."`
- **Hero Triple-Arch Captions**: `Two Hearts Aligned`, `Shower of Rose Petals`, `Hand in Hand`
- **Story Chapters**:
  - `CHAPTER ONE` — `First Steps Together` — `"Barefoot along a quiet garden pathway, walking forward side by side with effortless grace and laughter."`
  - `CHAPTER TWO` — `Gentle Gestures` — `"Quiet smiles and shared glances that turned simple afternoons into memories kept forever."`
- **Cordial Invitation**: `"With the blessings of our elders, the Pote family cordially invites all relatives, friends and well-wishers to celebrate the beautiful wedding ceremony of MR. Ashish and Miss Shweta."` + `"Your gracious presence and blessings will make this occasion even more special."`
- **Gratitude Closing**: `"May this sacred union always blossom with love, trust, and endless happiness. Your gracious presence and heartfelt blessings are the greatest gifts we could ever ask for."`
- **Designer Credit**: Configurable via `footer.designerCredit` (e.g., `Designed by @your_handle`).
- **Optional Extra Events / Sub-functions**: Support `subEvents[]` array (Haldi, Sangeet, Muhurat, Reception) rendered automatically if more than one item is added!
- **Optional WhatsApp RSVP**: Disabled by default (`optionalRsvp.enabled: false`), automatically renders a gold-bordered WhatsApp RSVP button if enabled with a phone number.

---

## 2. MULTI-COLOR SYSTEM (Same Theme Architecture, Multiple Festive Colors)
Lock the primary default palette to `jaipur-rose-coral` (`--bg-outer-top: #E46F7F`, `--bg-outer-mid: #D15366`, `--bg-outer-deep: #B93F53`, sunlit champagne gold `#DFBA6B`, ivory-pearl `#FFFDF7` → `#FAF2E4`).

Keep the particle animations rich and multi-colored by default (blending marigold orange `#F59E0B`, deep saffron `#EA7A16`, crimson rose `#E1496B`, blush rose `#F5A3B7`, warm jasmine ivory `#FFF3D9`, soft lilac/rose/gold butterflies, and shimmering gold dust).

Also support **live palette switching** (toggled by `weddingData.theme.showPaletteSwitcher`) using the 4 palettes already defined in `theme-tokens.css` by setting `data-palette` on `<html>`:
1. `jaipur-rose-coral` (Default — bright Jaipur pink / rose-coral & champagne gold)
2. `udaipur-marigold` (Saffron marigold & champagne gold)
3. `pushkar-lotus-blush` (Soft lotus blush & rose gold)
4. `jodhpur-sage-palace` (Airy peacock sage-mint & champagne gold)

Place a tiny, discreet floating swatch pill (only when `showPaletteSwitcher: true`) tucked cleanly near the top-left or inside the slide-out navigation menu so it never clutters the royal invitation layout.

---

## 3. TYPOGRAPHY (Load via Google Fonts in `index.html`)
- Display Titles (`ASHISH`, `SHWETA`): `Cinzel` / `Cinzel Decorative` (semi-bold, slight letter-spacing `0.06em`)
- Headings & Serif Copy: `Cormorant Garamond` (weights 400, 500, 600, italic)
- Script Connector & Accents (`weds`, `With Love & Gratitude`, arch captions): `Great Vibes`
- Readable Body: `Lora` (weight 400, 500, italic)
- Micro Eyebrows & Countdown Labels: `Plus Jakarta Sans` (uppercase, tracking `0.2em`, 10–12px)

---

## 4. COMPLETE SECTION-BY-SECTION ARCHITECTURE & ANIMATIONS

### Global Fixed Chrome (Persistent Across All Sections)
1. **Outer Ornate Filigree Border Frame**: Subtle fixed inset golden border frame with ornate floral corner flourishes (`CornerFlourish`) + delicate hanging pearl tassels (`HangingPearlTassels`) along the top edge.
2. **Global Canvas Particle Layer**: Mount `<PetalCanvas />` globally (`fixed inset-0 pointer-events-none z-20`) so multi-color petals, fluttering butterflies, and champagne gold sparkles drift seamlessly from the cover through the footer.
3. **Top-Right Floating Control Pill**: Compact translucent champagne-gold pill with:
   - Audio waveform / play-pause toggle button
   - `WELCOME` quick pill button (re-opens the Welcome Cover gate)
   - Hamburger menu `≡` opening a velvet-rose/gold slide-over drawer with smooth scroll links (`Welcome`, `Save The Date`, `Invitation`, `Families`, `Our Story`, `Venue`, `Gratitude`) + optional palette swatches.
4. **Bottom-Right Floating Circular Music Button (`♪`)**: Pulsing gentle gold halo when music plays. Plays `/audio/wedding-theme.mp3` if available; seamlessly falls back to a soft pentatonic Web Audio API ambient chime synthesizer so there are zero console errors if no MP3 is uploaded.

### Screen 0: Interactive Welcome Cover Overlay (`z-50`)
- Full-viewport (`100dvh`) luminous rose-coral canvas framed by peacock/floral gold filigree border and swaying hanging pearl tassels at the top.
- Center scalloped ivory-pearl **Jharokha Arch Card** (`jharokha-arch-frame`) with:
  - Gold **LotusCrest** (or custom inline SVG Ganesh mandala emblem cleanly drawn above the text) with gentle float animation (`animate-lotus-float`).
  - Eyebrow: `WEDDING CEREMONY` + `DiamondDivider`.
  - Title: `MR. Ashish` *`weds`* `Miss Shweta` in antique champagne gold serif & italic script.
  - Compact date/time pill: `Wednesday, 30 December 2026 • 6:31 PM`.
  - Shimmering rose-pink champagne-gold-trimmed button: `✨ TAP TO OPEN`.
- **Opening Transition Animation**: Clicking `TAP TO OPEN` triggers:
  1. Burst of 36 marigold + rose petals via `burstTrigger` prop on `<PetalCanvas />`.
  2. Attempts to start ambient wedding music / chimes (safely handling browser autoplay rules).
  3. Smooth palace-curtain parting / scale-fade exit (`AnimatePresence`) revealing the Hero section smoothly with zero scroll jump.

### Section 1: Hero & Three-Arch Couple Showcase
- Full vertical-first section centered inside a max-width mobile/tablet column (`max-w-[520px]` on mobile/tablet, elegant centered framed palace stage on desktop with surrounding rose-coral tapestry & denser floating petals in side margins!).
- Top eyebrow `WEDDING CEREMONY`, `DiamondDivider`, large gold title `ASHISH WEDS SHWETA`, subtitle `MR. Ashish Pote & Miss Shweta Pingale`.
- **Three Side-by-Side Ornate Gold-Trimmed Arched Photos**:
  - Left small arch (`heroLeft`), Center tall hero arch (`heroCenter` elevated slightly higher with golden shimmer halo), Right small arch (`heroRight`).
  - Graceful fallback placeholder illustration/gradient if a photo file hasn't been dropped into `/public/images/` yet — never show broken `<img>` icons!
  - Click any photo to open a clean **Royal Lightbox Modal** with left/right arrows & Esc close.
  - Italic script caption beneath each arch (`Two Hearts Aligned`, `Shower of Rose Petals`, `Hand in Hand`).
- Italic serif hero quote, slowly spinning `SubtleMandalaRing` behind `SCROLL DOWN`, and bouncing circular chevron button scrolling smoothly to Section 2.

### Section 2: Interactive Save The Date & Live Countdown
- Eyebrow: `✦ INTERACTIVE SAVE THE DATE`, heading: `A SPECIAL DATE AWAITS YOU`, subtext: `Something beautiful is waiting to be revealed...`.
- **Interactive Metallic Gold-Foil Scratch-to-Reveal Card** (HTML5 `<canvas>` overlay over the ivory-gold date card):
  - Users scratch away shimmering champagne-gold foil using finger touch or mouse drag to reveal `WE ARE GETTING MARRIED!`, `ASHISH weds SHWETA`, `Wednesday, 30 December 2026`, `6:31 PM`.
  - Auto-completes and triggers a celebratory petal burst once >42% is scratched.
  - Also include a subtle `Tap to reveal` button for accessibility/reduced-motion users!
- **Add to Calendar Button** (`ADD TO CALENDAR`): Generates and downloads a valid `.ics` calendar file client-side (`Asia/Kolkata` timezone, venue address, reminder alarm) AND offers a quick dropdown/option for Google Calendar direct link.
- **Live Countdown Strip**: Single ornate four-column scalloped ivory-gold card (`DAYS | HOURS | MINUTES | SECONDS`) ticking live to `event.dateISO` with subtle vertical flip/fade transitions via Framer Motion. Handles past-date gracefully (`"Celebrating Together!"`).

### Section 3: Cordial Invitation Card
- Large ornate ivory-pearl **Jharokha Arch Card** topped by `LotusCrest`, eyebrow `WEDDING CEREMONY`, `DiamondDivider`, heading `Cordial Invitation`.
- Formal invitation copy from `weddingData.families`, italic blessing line, inner gold-hairline box highlighting `THE GROOM` (`MR. Ashish Pote`), pulsing circular heart divider, `THE BRIDE` (`Miss Shweta Pingale`).
- Lower strip displaying `WEDDING CEREMONY`, `Wednesday, 30 December 2026`, `Auspicious Time: 6:31 PM`, and `With Warm Regards, The Pote Family`.

### Section 4: With Blessings From Both Families
- Eyebrow: `TWO FAMILIES, ONE BEAUTIFUL UNION`, heading: `With Blessings From Both Families`.
- Two ornate corner-flourished ivory cards (`grid-cols-1 sm:grid-cols-2`):
  - Groom card (`THE GROOM`, full name, `GROOM'S FAMILY`, lineage, `RESIDENCE` pill).
  - Bride card (`THE BRIDE`, full name, `BRIDE'S FAMILY`, lineage, `RESIDENCE` pill).
- Reveal with subtle staggered `whileInView` left/right glide animations.

### Section 5: Our Story — Animated Vertical Timeline
- Eyebrow: `A GLIMPSE OF OUR JOURNEY`, heading: `Our Story`, subtext.
- Vertical center champagne-gold line that **progressively draws downward as the user scrolls** (`useScroll` + `useSpring` + `scaleY`).
- Alternating left/right chapters with circular gold node medallions (`⋮` / heart dot) and rounded gold-bordered photo cards that open in the Lightbox on click. (On small mobile widths, keep clean balanced side-by-side or neatly stacked alternating rhythm with the vertical line aligned cleanly!)

### Section 6: Wedding Details (When & Where + Live Map)
- Eyebrow: `WHEN & WHERE`, heading: `Wedding Details`, subtext.
- Two side-by-side ivory cards (Calendar icon circle for `WEDDING DATE`, Clock icon circle for `AUSPICIOUS TIME`).
- If `subEvents` has multiple ceremonies (e.g. Haldi/Sangeet/Reception), render them cleanly as a horizontal/stacked gold-trimmed schedule grid!
- Full-width ornate ivory **Venue Card**: Pin icon circle, `WEDDING VENUE`, `Sailila Garden Mangal Karyalay`, full two-line address.
- Styled **interactive Google Maps iframe embed** wrapped in a thin gold rounded frame with an `Open in Maps` badge.
- Prominent ornate rose-pink champagne-gold-trimmed button: `GET DIRECTIONS` (opens Google Maps directions in a new tab).

### Section 7: Pre-Footer Polaroid Gallery, Love & Gratitude, Replay & Footer
- Two subtly tilted Polaroid-style couple frames (`rotate-[-3deg]` / `rotate-[3deg]`, leveling smoothly on hover): left rendered monochrome/heritage (`footerPolaroidLeft.grayscale`), right full color (`footerPolaroidRight`).
- Floating `LotusCrest` overlapping a faintly spinning `SubtleMandalaRing`.
- Flowing script heading: `With Love & Gratitude`.
- Blessing quote in italic serif, couple signature `MR. Ashish ♥ Miss Shweta`, date/time line.
- Optional WhatsApp RSVP button (only visible when `weddingData.optionalRsvp.enabled === true`).
- Gold-bordered pill button: `↻ REPLAY WELCOME` (scrolls smoothly to top and re-opens the Welcome Cover with fresh animation).
- Footer strip: `WEDDING CEREMONY • WITH WARM REGARDS: THE POTE FAMILY` + subtle editable credit badge (`weddingData.footer.designerCredit`).

---

## 5. TECHNICAL QUALITY, RESPONSIVENESS & DEPLOYMENT CHECKLIST
1. Install dependencies cleanly (`npm install`) and verify `npm run build` succeeds with zero TypeScript/ESLint/Vite errors.
2. Wrap all `<img />` elements in a reusable `RoyalImage` component that gracefully displays a warm champagne/rose gradient placeholder with subtle lotus icon if an image isn't found in `/public/images/`, so preview works immediately before real photos are added.
3. Ensure `100dvh` safe-area spacing (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`) for mobile notch phones and smooth performance on mid-range Android devices.
4. Keep desktop view gorgeous: center the ornate invitation stage nicely with luminous rose-coral side wings, soft golden vignette, corner flourishes, and floating petals filling the full viewport width.
5. Respect `prefers-reduced-motion` across both Framer Motion (`<MotionConfig reducedMotion="user">`) and `<PetalCanvas />`.
6. Include semantic HTML, descriptive `alt` tags, keyboard-accessible buttons & lightbox (`Esc` to close, arrow keys), and crisp contrast ratios on warm ivory cards.
7. Include proper Open Graph / WhatsApp link preview `<meta>` tags in `index.html` (title, description, theme color `#D15366`) so sharing the Vercel link on WhatsApp looks royal!
8. Run `npm run dev` to visually inspect on mobile (`390×844`) and desktop (`1440×900`) viewports: verify cover reveal, scratch card touch/mouse, `.ics` download, live countdown ticks, Google Maps embed, lightbox modal, audio toggle fallback, palette switcher, and zero console warnings/errors.
