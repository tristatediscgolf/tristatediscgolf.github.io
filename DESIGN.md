---
name: Tri-State Disc Golf Association
description: Disc golf across Massachusetts, Vermont, & New Hampshire, with standings, schedules, courses, and leagues in one place.
colors:
  primary: "#334155"
  secondary: "#1F6FB5"
  accent: "#2F855A"
  accent-light: "#9AE6B4"
  ink: "#1E293B"
  muted: "#E2E8F0"
  surface: "#F1F5F9"
  border: "#CBD5E1"
  background: "#F8FAFC"
  panel: "#FFFFFF"
  body-text: "#0F172A"
  secondary-text: "#334155"
  quiet-text: "#64748B"
  info-tint: "#E9F1F8"
  tier-gold-bg: "#FEF3C7"
  tier-gold-text: "#78350F"
typography:
  display:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.025em"
  headline:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.025em"
  title:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.025em"
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.025em"
  eyebrow:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.2em"
  data:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.ink}"
  chip-meta:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
  chip-info:
    backgroundColor: "{colors.info-tint}"
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
  chip-tier-gold:
    backgroundColor: "{colors.tier-gold-bg}"
    textColor: "{colors.tier-gold-text}"
    rounded: "{rounded.md}"
    padding: "2px 12px"
  chip-tier-platinum:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "2px 12px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.primary}"
  nav-link-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.body-text}"
    rounded: "{rounded.md}"
    padding: "20px"
  page-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
    typography: "{typography.display}"
    padding: "48px 24px"
  table-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    padding: "12px 16px"
---

# Design System: Tri-State Disc Golf Association

## Overview

**Creative North Star: "The Regional Scorecard"**

Above all, this is a well-kept scorecard for a three-state region: standings, schedules, course records, and league times in tidy rows that a player can read on a phone in the parking lot. The scorecard sets the order of things. Condensed uppercase labels, slate header bars, tabular numbers, and quiet dividers make the data look settled and trustworthy.

Two other ideas shape how it feels. The **Course Kiosk**, the signboard at hole 1, makes it sturdy and useful at a glance: plain labels, no decoration standing between a player and the answer. The **Trailhead Board**, the community notice board at the edge of the woods, makes it friendly, outdoorsy, and local. Real photos of real courses and real people carry that warmth, along with the greens and blues of New England woods and water, and the steady habit of naming the club that runs each course.

The density is moderate. Pages sit in a centered column up to 72rem wide, with generous vertical rhythm between sections and compact rows inside the data. The mood is friendly, outdoorsy, and local, never corporate or flashy.

**Key Characteristics:**
- Condensed, uppercase Barlow Condensed for every heading, label, button, and chip. Source Sans 3 for reading.
- A cool slate base with two signal colors: White Pine Green for actions and Trail Marker Blue for links.
- Slate title banners and table headers frame each page like the top of a scorecard.
- Real course and community photography wherever there's an image slot.
- Gently curved corners (8px) everywhere. Borders hold the structure, and shadows are on their way out.

## Colors

A cool New England slate base, with two signal colors taken from pine woods and trail blazes.

### Primary
- **Granite Slate** (`primary`): The structural color. Page title banners, the footer, table header bars, section headings, and the active nav item. It's the frame of the scorecard. It doubles as secondary body text (`secondary-text`).

### Secondary
- **Trail Marker Blue** (`secondary`): Where to go next. Inline links, player and event names in standings and schedules, "Browse all" and "Read all" links, and heading hover. Its pale wash (`info-tint`) is reserved for informational chips.

### Tertiary
- **White Pine Green** (`accent`): The call to act. Primary buttons ("Explore the Series", "View Course"), link hover on light backgrounds, the left rule on highlight cards, and the "Tentative" flag.
- **Lichen Green** (`accent-light`): Hover color for links on Granite Slate (in the footer). Use it only on dark backgrounds.

### Neutral
- **Night Ink** (`ink`): Nav links, chip text, and strong text on light surfaces.
- **Body Ink** (`body-text`): Default body copy.
- **Quiet Slate** (`quiet-text`): Dates, metadata lines, and column headers in preview tables.
- **Morning Fog** (`background`): The page background.
- **Mist** (`surface`): Hero background and light text on Granite Slate.
- **Weathered Birch** (`muted`): Chip backgrounds, image placeholders, hover backgrounds, and even-row striping in tables (at 30%).
- **Trail Edge** (`border`): Card, panel, table, and divider borders.
- **Panel White** (`panel`): Card and table surfaces (often at 90% opacity over the page).

### Tier colors (Series only)
- **Gold tier** (`tier-gold-bg` / `tier-gold-text`): A pale amber chip for Gold-tier events. Platinum uses Granite Slate with white text, and Iron uses Weathered Birch with Night Ink.

### Named Rules
**The Two Signals Rule.** Green means "do something" (buttons, calls to action). Blue means "go somewhere" (links). Don't swap them, and don't add a third signal hue.

**The One Palette File Rule.** Every brand color is set in `src/config/theme.mjs` and used through `brand-*` classes. Never hard-code a brand hex in a template. (The Tailwind slate and amber shades above are the only exceptions, used for text weight and tier chips.)

## Typography

**Display Font:** Barlow Condensed (with ui-sans-serif, system-ui fallback)
**Body Font:** Source Sans 3 (with ui-sans-serif, system-ui fallback)

**Character:** Barlow Condensed is the scorecard and the signboard: narrow, athletic, and uppercase, so long course and event names fit and still read as labels. Source Sans 3 is the friendly voice for directions, history, and news.

### Hierarchy
- **Display** (600, 3rem to 3.75rem, line-height 1, uppercase): Page titles in the slate banner and the home hero tagline.
- **Headline** (600, 1.875rem to 2.25rem, uppercase): Section headings ("Series Schedule", "Local Courses", "Standings").
- **Title** (600, 1.5rem to 1.875rem, uppercase): Card titles, course names, news headlines, division names.
- **Body** (400, 1rem, line-height 1.75): Running copy and Markdown content (rendered through `prose-slate`, with headings switched to the display face). Keep reading measure near 65–75ch, as `max-w-2xl` intros already do.
- **Label** (600, 1rem, tracking 0.025em, uppercase): Buttons, nav links, chips, dates, and "Read all" links.
- **Eyebrow** (600, 1rem, tracking 0.2em, uppercase): Small kickers above a title ("Tri-State Series", "Get Involved").
- **Data** (400, 1rem, tabular figures): Table cells. Points columns are semibold with `tabular-nums`, right-aligned.

### Named Rules
**The Condensed Caps Rule.** Every heading, label, button, chip, and table header is Barlow Condensed in uppercase. Running text and table cells never are.

**The Aligned Numbers Rule.** Any column of scores, points, or counts uses tabular figures and right alignment, so the numbers line up like a printed scorecard.

## Layout

- **Container:** centered, `max-w-6xl` (72rem) for the home page, Series, and navigation. `max-w-5xl` (64rem) for content pages such as courses and about. The side gutter is 24px (`px-6`) at every width.
- **Section rhythm:** home sections use 40px of vertical padding, growing to 56px from `sm` up (`py-10 sm:py-14`). Content pages sit under the banner with 48px of padding (`py-12`). Footer sits 64px below content.
- **Page banner:** each inner page opens with a full-width Granite Slate banner (`.page-header`, 48px vertical padding, centered display title, optional eyebrow and intro).
- **Grids:** card collections use one column, then three from `md` up (`md:grid-cols-3`) on the home page, and two from `md` up on index pages. Gaps are 20–24px.
- **Hero:** two columns from `lg` up (1.15fr text, 0.85fr photo). It stacks on phones, with centered logo, tagline, and buttons.
- **Tables:** full width, scrolling sideways inside a rounded bordered wrapper. On phones, secondary columns (tier, location) collapse into a line under the event name rather than squeezing the table.
- **Navigation:** sticky top bar. Below `md` it becomes a toggle button that opens a dropdown panel.

## Elevation & Depth

The system is moving toward **flat, border-led depth**. Today, white panels sit on the Morning Fog page with a 1px Trail Edge border *and* a wide, soft ambient shadow. Some use `backdrop-blur` and 90% white. Linked cards rise 2px on hover. Going forward, the border and the step from Morning Fog to Panel White should do the structural work, and shadows should step back.

### Shadow Vocabulary (incumbent)
- **Soft** (`box-shadow: 0 12px 30px -18px rgba(15, 23, 42, 0.45)`): The hero's primary button and the Highlights cards.
- **Panel** (`box-shadow: 0 18px 44px -26px rgba(15, 23, 42, 0.45)`): Every `.surface-panel` (course cards, news, division previews, the call-to-action band) and the mobile nav dropdown.

### Named Rules
**The Border First Rule.** New surfaces separate themselves with a 1px Trail Edge border and a tonal step. They don't add a shadow. Keep existing shadows until a refinement pass removes them on purpose, and don't add new shadow tokens.

**The Floating Menu Exception.** A shadow is justified only on things that float above content: the open mobile nav dropdown, and future menus or popovers.

## Shapes

Gently curved corners (8px, `rounded-lg`) are the one form language: buttons, cards, panels, chips, nav pills, table wrappers, photo frames, and season tabs. Small tier chips in the phone table layout drop to 4px. Photos are cropped to fill (`object-cover`) inside the panel's corner, with a Trail Edge border along the bottom where an image meets the card body. Highlight cards carry a 4px White Pine Green rule on the left of the title, like a trail blaze. The full circle appears only in the hero's decorative glow.

## Components

### Buttons
Sturdy and plain: a condensed uppercase label in a gently curved block.
- **Shape:** gently curved (8px).
- **Primary:** White Pine Green fill, white label, 12px × 20px padding (8px × 16px in compact card footers). Hover turns it Granite Slate.
- **Secondary:** Morning Fog fill, a 1px border (Trail Edge or 40% Night Ink), Night Ink label. Hover fills it with Weathered Birch.
- **On dark (call-to-action band):** Mist fill with a Granite Slate label for the main action, and ghost buttons with a 40% Mist border and a 10% white hover for the rest.
- **Focus:** no custom focus style yet. Buttons use the browser default (see Do's).

### Chips
- **Meta chip:** Weathered Birch background, Night Ink label (hole count, event type).
- **Info chip:** Trail Marker Blue at 10% behind blue text. No current use; it last labeled course difficulty, which was removed.
- **Rating chip:** the meta chip with the UDisc logo before the rating ("4.3"). Screen readers hear "UDisc rating 4.3 out of 5".
- **Tier chips:** Platinum is slate, Gold is pale amber, Iron is Weathered Birch.
- **Status flag:** White Pine Green with a white label ("Tentative").

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** Panel White at 90% over Morning Fog.
- **Shadow Strategy:** the Panel shadow today. New cards follow the Border First Rule.
- **Border:** 1px Trail Edge.
- **Internal Padding:** 20px (24px on highlight cards). Image slots are 176–208px tall and fill with Weathered Birch when there's no photo.
- **Linked cards:** the whole card is the link. The title shifts from Granite Slate to Trail Marker Blue on hover, and the card rises 2px.

### Navigation
- **Bar:** sticky, Morning Fog at 95% with backdrop blur and a Trail Edge bottom border. The wordmark is condensed uppercase Night Ink and shortens to "Tri-State DGA" below `xl`.
- **Links:** condensed uppercase label pills (8px × 12px). Hover fills them with Weathered Birch and turns the text Granite Slate. The active link is a solid Granite Slate pill with white text.
- **Mobile:** a 40px bordered toggle opens a dropdown panel under the bar with the links stacked.
- **Footer:** a Granite Slate band with two link columns, Quick Links and About. Eyebrow headings are Mist at 80%, and links turn Lichen Green on hover.

### Scorecard Table (signature)
The Series schedule and standings are the heart of the system.
- **Wrapper:** 8px corners, 1px Trail Edge border, white fill, horizontal scroll on overflow.
- **Header:** a Granite Slate bar with white condensed uppercase labels (12px × 16px cells). Preview tables inside division cards use a lighter header instead: Quiet Slate condensed labels on white.
- **Rows:** 1px Weathered Birch top rules, with even rows striped in Weathered Birch at 30%. Player and event names are Trail Marker Blue links to PDGA.
- **Numbers:** right-aligned, tabular, and semibold for points.
- **Footer link:** "Full <division> standings" sits below a Trail Edge rule.

### Page Banner (signature)
A full-width Granite Slate band with a centered display title, an optional eyebrow in Mist at 80% (0.2em tracking), and an optional intro line. It opens every inner page.

## Do's and Don'ts

### Do:
- **Do** take every color from `src/config/theme.mjs` through `brand-*` classes, so a palette change reaches every page.
- **Do** set headings, labels, buttons, chips, and table headers in uppercase Barlow Condensed, and running text in Source Sans 3.
- **Do** keep green for actions and blue for links (The Two Signals Rule).
- **Do** right-align numeric columns with tabular figures.
- **Do** use real course and community photos in image slots. Fall back to a plain Weathered Birch block, never stock imagery.
- **Do** separate new surfaces with a 1px Trail Edge border and a tonal step rather than a shadow (The Border First Rule).
- **Do** add a visible focus style that matches the hover treatment when touching interactive components. Today they rely on browser defaults.
- **Do** place the Association logo (`public/images/tri-state-logo.png`, black line art on a transparent background) on light surfaces only; on dark ones its lines disappear.

### Don't:
- **Don't** hard-code brand hex values in templates.
- **Don't** add new shadow tokens or put shadows on non-floating surfaces.
- **Don't** introduce a third signal hue, or use White Pine Green for plain links.
- **Don't** set running text or table data in the condensed display face.
