---
name: Aether8
description: Intelligent Systems, Infinite Possibilities. A Canadian modernist identity program for an AI engineering firm.
colors:
  ink: "#0b0b0c"
  ink-soft: "#3d4048"
  ink-mute: "#5d616b"
  ultra: "#1f3fd1"
  mist: "#ebe3d2"
  rule: "#d6ccb8"
  paper: "#f4eee2"
  error: "#b42318"
  signal: "#ff7a45"
  ultra-deep: "#1530a8"
  ultra-wash: "#eef1fd"
  bg: "#f4eee2"
  card: "#faf6ed"
  fg: "#0b0b0c"
  link: "#1f3fd1"
  dark-bg: "#0b0b0c"
  dark-raised: "#15161a"
  dark-fg: "#f4eee2"
  dark-link: "#8ea2ff"
  dark-rule: "#2a2c33"
  dark-ultra-wash: "#141a3a"
typography:
  hero:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 5.3vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.04em"
    fontVariation: "\"wdth\" 118"
  display:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.3rem, 5.2vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 118"
  wordmark:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 7vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.8rem, 3.1vw, 2.9rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 118"
  title:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 112"
  lead:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontVariation: "\"wdth\" 110"
  button:
    fontFamily: "Archivo Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 650
    letterSpacing: "0.04em"
    fontVariation: "\"wdth\" 110"
rounded:
  none: "0px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  column-gap: "24px"
  row: "32px"
  section-sm: "80px"
  section: "96px"
  section-md: "112px"
  section-lg: "128px"
  container: "1312px"
components:
  button-primary:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-primary-on-field-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-small:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "52px"
  nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    height: "72px"
  field-ultra:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.paper}"
    padding: "96px 0"
  field-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "96px 0"
  band-mist:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    padding: "96px 0"
  status-marker:
    backgroundColor: "{colors.ultra}"
    rounded: "{rounded.none}"
    size: "0.6rem"
  sample-table-caption:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "12px 20px"
---

# Design System: Aether8

## Overview

**Creative North Star: "National Identity Program"**

Aether8 is presented the way a Canadian crown corporation or a world's fair would have been in the 1960s: as an identity program, not a website theme. The lineage is CN's 1960 identity and Expo 67. One mark, one typeface, one blue, a strict 12-column grid, and flat colour fields that own whole regions of the page. The system reads as engineered, public and permanent, which is the point for a firm whose promise is production-grade reliability.

The mark is the Over-Under 8: a single monoline stroke that draws the figure 8 and passes over itself at the crossing, so the 8 is also an infinity loop. It is paired with hand-drawn monoline capitals AETHER, square-cut with mitred joins. The binding tagline, Intelligent Systems, Infinite Possibilities, travels with the mark (beneath the hero 8, beneath the footer logo). The 8 is the only graphic on the site. Everything else is type, rules and fields.

Density is generous and editorial-industrial: big expanded headlines, long measured body copy on white, and section changes marked either by a 2px ink rule or by switching the whole ground to ultramarine, ink or mist. The system explicitly rejects the dark neon-glow AI template and the cream editorial consultancy look.

**Key Characteristics:**
- White paper ground; ultramarine and ink used as full-bleed fields, never as tinted cards.
- One typeface (Archivo variable), width axis doing the hierarchy work: expanded for display, normal for reading.
- Zero corner radius on every element, including the favicon and avatar tiles.
- 2px ink rules between sections and above grouped items; 1px rules between rows.
- Square geometry for every marker: status squares, square bullets, square sequence nodes.
- One authored motion: the 8 draws itself once, then a white signal dot travels the loop.

## Colors

A two-colour identity (ink and ultramarine) on white paper, with cool greys doing structural work and one small signal colour. Components use role tokens (`bg`, `fg`, `link`) so the same markup renders in light and dark mode; `ink` and `ultra` stay literal for colour fields.

Brand proportions for every surface (site, decks, proposals, social, print): ivory about 60%, ink about 25%, ultramarine about 15%, signal under 5%.

### Primary
- **Expo Ultramarine** (`ultra`): the identity colour. It fills whole sections (the Discover/Deploy/Run field, product "how it works" fields, the About principles field), the primary button, the 8 in the nav lockup and hero, status squares, text links (`link-arrow`), the second sentence of the hero headline, scores in sample tables, focus outlines, selection and the caret. White on ultramarine measures 7.8:1, so body copy may sit on it at 85% white.

### Neutral
- **Signal Ink** (`ink`): primary text, the 2px section rules, the line button, field borders, sample-table caption bar, and the closing CTA and footer fields. Button hover state.
- **Graphite** (`ink-soft`): secondary body copy, nav links at rest, supporting paragraphs under headlines.
- **Slate** (`ink-mute`): tertiary text only: tags rows, helper text, placeholders, table column heads, muted rows (6.2:1 on paper, 5.2:1 on mist).
- **Survey Mist** (`mist`): the one quiet band per page (the homepage "Built for SMBs" section) and the scrollbar track.
- **Hairline** (`rule`): 1px row dividers in lists, tables and the mobile menu; the 1px rule under the sticky nav. Never used for text.
- **Ivory** (`paper`, #f4eee2): the ground, a clear warm ivory. Mist (#ebe3d2) and Hairline (#d6ccb8) are warmed to sit with it; Card (#faf6ed) is the slightly lighter surface for product rows. Text, buttons and lines on ultramarine and ink use ivory (#f4eee2), never pure white.
- **Error Red** (`error`): invalid field border and form error text only. It is a literal in the code, not an `@theme` token.

- **Deep Ultramarine** (`ultra-deep`): the oversized 8 set tone-on-tone inside ultramarine fields.
- **Wash** (`ultra-wash`): the Pursuit lead panel and the service-row hover wipe.

### Signal
- **Signal Orange** (`signal`, #ff7a45): ultramarine's complement, used only for live state and one highlight per surface: the comet travelling the hero 8, solid status squares (Accepting new clients, Live), and solid orange display words: the rotating word in the hero headline and "Run." in the process field. #ff7a45 is chosen over a deeper orange because it clears 3:1 contrast as large text on ultramarine. Never body text, never a field, under 5% of any surface.

### Dark mode
The site follows the visitor's system setting (`prefers-color-scheme`). Ink (#0b0b0c) becomes the ground, Ivory (#f4eee2) the text, Graphite (#15161a) the raised ground for the closing field, footer and mist bands. Ultramarine fields and the primary button keep #1f3fd1; blue text, links, the nav 8 and table scores switch to Night Ultramarine (#8ea2ff) because ultramarine text fails contrast on ink. Rules become #2a2c33 and the wash becomes #141a3a.

### Gradients
Gradients are light, not decoration, and they follow one rule: **Signal Orange never mixes with ultramarine.** Orange laid over blue blends to magenta and mauve, and blue fading into ivory goes lilac, so every gradient keeps the two apart.
- **Hero horizon:** a soft fade in a fixed 16rem band at the bottom of the hero (so the 8 always sits on solid blue): ultramarine lightens through its own tints (#4d6ae6, #9fb2f2, #dcdfef) into ivory, and a low Signal Orange glow (42%) sits only over the near-ivory part, reading as peach rather than pink, before the band ends in the page ivory. No dark band. In dark mode the band eases ultramarine down through navy into ink with a faint ember glow instead.
- **Ultramarine fields** (`glow-ultra`) and the **Pursuit panel** (`panel-ultra`): tone-on-tone blue light only, a brighter ultramarine bloom (rgb 84 112 255) at the top and Deep Ultramarine at the far corner.
- **Ink fields** (`glow-ink`) and panels (`panel-ink`, `panel-warm`): this is where orange glows belong, as an ember over ink or a sunrise over peach-ivory.
No gradient text, no gradient buttons, no purple, pink or lilac anywhere.

### Named Rules
**The Field Rule.** Ultramarine and ink appear either as a whole full-bleed section or as a small solid element (button, square, mark, link). There is no in-between: no ultramarine cards on white, no blue gradients. Two sanctioned exceptions: the Wash panel that sets Pursuit apart as the live product, and the Scrnr waitlist success state, a solid ultramarine block that replaces the form once it is submitted.

**The One-Field Rhythm Rule.** A page alternates white sections with one ultramarine field, optionally one mist band, and always ends on ink (closing CTA or footer).

## Typography

**Display Font:** Archivo Variable, expanded (with Helvetica Neue, Arial)
**Body Font:** Archivo Variable, normal width (same family)

**Character:** One grotesque, two voices. The width axis carries hierarchy: headlines run at 112 to 125% width and weight 800 with tight negative tracking, reading as signage; body runs at normal width and 400 weight for long-form reading. Self-hosted via `@fontsource-variable/archivo` (weight 100 to 900, width 62 to 125%, `font-display: swap`).

### Hierarchy
- **Display** (800, width 118%, clamp(2.6rem, 6.4vw, 6rem), line-height 0.96): headlines inside ultramarine fields, the About hero and the closing CTA.
- **Wordmark** (800, width 122 to 125%, clamp(3.5rem, 9vw, 6rem), line-height 0.92): product names as page titles (Pursuit, Scrnr; Showwalker steps down to clamp(3rem, 7.4vw, 5.5rem) at 122% to fit its length). On the homepage product grid the lead product name uses 125% width at 3rem (3.75rem from 640px).
- **Hero headline** (800, width 118%, clamp(2.4rem, 4.3vw, 4.5rem), line-height 1, tracking -0.03em): homepage first viewport only, sized to share the row with the mark.
- **Headline** (800, width 118%, clamp(2rem, 3.8vw, 3.5rem), line-height 1.02): section headlines on white and mist.
- **Title** (800, width 112 to 118%, 1.25 to 1.875rem): item headings in rows, sequences and principle blocks. 112% for row items, 115 to 118% for sequence steps.
- **Lead** (400, normal width, 1.125 to 1.25rem, relaxed): the paragraph directly under a hero headline; product taglines use 1.5rem at 105% width.
- **Body** (400, normal width, 1.0625rem, line-height 1.6): all running copy, held to 24 to 42rem measures (34rem most common).
- **Label** (600, width 110%, 0.8125rem, tracking 0.08em, uppercase): nav links, tags rows, status lines, table heads, footer column heads, the tagline (tracking opened to 0.22em under the hero mark).

### Named Rules
**The Width-Is-Hierarchy Rule.** Never introduce a second family or a serif for contrast. Contrast comes from the width axis (normal vs 110 to 125%) and weight (400 vs 800).

**The Tabular Rule.** Figures that are compared (scores, booth numbers, fact figures) use tabular numerals (`tnum`).

## Layout

- **Container:** max 82rem, centred, side gutters 1rem below 640px and 2rem above.
- **Grid:** a literal 12-column grid with a 1.5rem column gap, used on every section. Common splits: 7/5 (hero headline vs mark), 4/8 (sticky headline vs row list), 5/6 offset to start at column 7 (prose vs principles), 6/6 (product hero vs sample table), headline 7 with a supporting paragraph pinned to columns 9 to 12 and bottom-aligned.
- **Section rhythm:** homepage sections 6rem padding, 8rem from 768px; inner pages 5rem, 7rem from 768px; product heroes 4rem, 6rem from 768px. Rows inside lists use 2rem vertical padding.
- **Breakpoints:** 640px (gutter widens, buttons go inline), 768px (sequence turns horizontal, 3-up grids), 1024px (12-column splits engage; hero becomes side by side).
- **First viewport:** headline and working brief form on the left; the Over-Under 8 at min(68vh, 44rem) on the right with the tagline beneath. Below 1024px the mark moves above the headline at min(22vh, 12rem).
- **Sticky nav:** 4.5rem tall; anchors offset by 5.5rem scroll padding.

### Named Rules
**The Ruled Section Rule.** Consecutive white sections are separated by a full-bleed 2px ink rule. Grouped items inside a section (principles, facts, capabilities) each carry their own 2px ink top rule; rows in a list carry 1px `rule` dividers under a 1px ink top line.

## Elevation & Depth

The system is flat. There are no elevation shadows anywhere. Depth is conveyed by colour fields (white, mist, ultramarine, ink) and by rules. The only `box-shadow` declarations in the build are rules drawn with shadow syntax: the 1px nav underline, the 2px inset outline of the line button, the 2px outline ring around the sample table, and the 2px inset outline of the open status square.

### Named Rules
**The No-Lift Rule.** Nothing floats. Hover never raises an element; it changes fill (button to ink) or draws an underline. A shadow may only ever be a hard rule of 1 or 2px with zero blur.

## Shapes

Every corner is square (0px): buttons, fields, select, tables, the waitlist panel, success panel, favicon and avatar tiles. Markers are squares, never dots: 0.6rem status squares (solid for live or available, 2px outline for early access), 0.42rem square bullets, 12px square nodes on sequence lines. Strokes are monoline and square-ended: the arrow glyph uses square linecaps, the select chevron likewise, the FAQ toggle is two 2px bars that rotate into a minus. The only curve in the system is the 8 itself.

## Components

### Buttons
Square, uppercase, one weight; press feedback rather than lift.
- **Shape:** square corners (0px), 3.25rem tall, 1.5rem horizontal padding; small variant 2.5rem tall, 1rem padding, 0.8125rem text.
- **Primary:** white uppercase label on ultramarine, often with a 16px square-cap arrow.
- **Hover / Focus:** fill shifts to ink over 200ms; the arrow nudges 3px right; press scales to 0.97 over 160ms with the strong ease-out. On ultramarine or ink fields hover inverts to white with ink text. Focus is a 2px ultramarine outline offset 3px (white on ultramarine and ink fields). Disabled drops to 45% opacity.
- **Line:** transparent with a 2px inset ink outline and ink text; hover fills ink with white text. Used as the secondary action beside a primary.
- **Text link with arrow:** semibold ultramarine text, 108% width, underline fades in on hover. Used for tertiary actions (Request Access, Join Waitlist, Read our story).

### Status Markers
- **Style:** a label-style line led by a 0.6rem square. A solid Signal Orange square means live or open (Pursuit Live, Accepting new clients); a 2px outlined link-blue square means early access.
- **State:** never animated, never a glowing or pulsing dot.

### Inputs / Fields
- **Style:** white fill, 2px ink border, square corners, 3.25rem tall, 1rem padding, 1rem text; slate placeholder. Labels sit above in semibold body text. Select uses the same field with a square-cap ink chevron.
- **Focus:** border switches to ultramarine (no glow, outline suppressed).
- **Error:** border switches to error red, with a plain-language message in the helper line or an alert line above the submit button. Errors clear on input.
- **Joined form:** on the homepage hero the field drops its right border and butts directly into the primary button on one line from 640px.

### Navigation
- **Style:** sticky white bar, 4.5rem tall, 1px hairline rule beneath. Lockup left: ink AETHER with ultramarine 8.
- **Links:** uppercase labels in graphite; hover and current page turn ink and draw a 2px ultramarine underline that scales in from the left (240ms). A small primary button ends the row.
- **Mobile:** below 768px the links collapse behind a text "Menu" toggle (becomes "Close"); the panel is a stacked list of 1.25rem bold links divided by 1px rules, with a full primary button. Escape closes it.

### Sequence Line (signature)
The one device for every ordered process (Discover / Deploy / Run, product how-it-works). A continuous 2px rule in the current text colour with 12px solid square nodes. Vertical along the left edge on mobile; from 768px it becomes a horizontal top rule across a 3-column grid with a node above each step. On ultramarine fields it renders white. When the sequence scrolls into view the rule draws in (1.1s strong ease-out) and the nodes appear in turn, 250ms apart; content is visible without JavaScript and under reduced motion.

### Sample Table (signature)
Product proof rendered as data, not screenshots. A white table framed by a 2px ink outline, with an ink caption bar carrying a label-style title (Product / View). Label-style slate column heads, 1px hairline rows, first column semibold, last column right-aligned, tabular, bold, ultramarine score; a muted row in slate shows a non-qualifying record. Numeric scores carry a 3px bar (no track) scaled to the score; rows cascade in 60ms apart and the bars grow when the table enters the viewport. Always footed by a hairline and an "Illustrative sample" disclosure.

### Colour Fields
- **Hero field:** the homepage first viewport is a full ultramarine field. A poster headline in ivory, "Intelligence built for your [word]", where the last word cycles business, sales team, operations, marketing, customers, set in solid Signal Orange (no underline). Beneath it a flow line names the matching workflow (input, arrow, outcome). The data-bits 8 fills the right column, with the tagline set inside its loops: Intelligent Systems in the upper loop, Infinite Possibilities in the lower, in Archivo 800 at 112% width, mixed case, sized at 0.095 of the 8's scale (about 28px at 1440x900) so it always fills the loop by the same proportion. On phones, where the loops are too small for text, the two phrases sit as single 11px lines directly under the 8. Talk to Us (ivory button) and How we work (white outline) sit under the copy. Desktop splits copy and figure 5.4 : 6.6 so the sideways infinity has room. Below 1024px the 8 stays beside the copy: a narrow right column (45%) next to the headline and flow line, with the description and buttons running full width below; the loop labels hide under 640px, where the 8 is too small to carry them.
- **Ultramarine field:** full-bleed section, white display headline, 85% white body, white sequence line, an oversized cropped 8 in Deep Ultramarine behind the content. One per page besides the hero.
- **Ink closing field:** carries the oversized 8 at 7% white. The closing CTA (display headline, 80% white body, primary button with white hover, email link) flowing into the ink footer, whose columns use label heads at 55% white and a 15% white hairline above the legal row.
- **Mist band:** a quiet section on the homepage for principles, items ruled in 2px ink.

### Switchers (services and products)
Services (Redesign and build / Grow / Enable and protect) and products (Pursuit / Showwalker / Scrnr) both sit behind the same three-tab control: a mist strip of square tabs, each with the product name and its status square; the selected tab takes the card ground and a 3px ultramarine top rule. One panel shows at a time (copy left, gradient showcase panel with its sample table right) and eases in over 320ms. Accessible tabs: arrow keys, Home and End move between them, and keyboard changes switch the panel instantly (only pointer changes ease in). Pressing a tab scales its label to 0.97. On phones the status text drops to just its square, and the service tabs shorten to Build / Grow / Protect so all three sit on one line.

### Live System Cards
"See it run" proves the build-and-run story with two illustrative cards: an agent conversation on an ink ember panel (prospect bubbles outlined in ivory, agent bubbles filled ivory, ending in a Signal status "Qualified, routed to sales"; messages appear 0.7s apart when scrolled into view), and an observability card on the card ground (success-rate line in link blue drawing in against a dashed Signal Orange service-level target, the one dip marked, three tabular stats). Both are labelled illustrative.

### Lead-in Sentences
Body paragraphs in services, principles, process steps, About eras and FAQ answers open with their first sentence in the primary text colour at weight 560, and continue in the muted colour, so a reader can scan the leads alone.

### Service Rows
Shown one group at a time inside the services switcher. Each row is a link that opens an email about that service. On pointer hover or keyboard focus a Wash tint wipes in from the left (clip-path, 260ms strong ease-out), the name turns link blue and a "Talk to Us" arrow slides in. Touch devices get no hover state.

### The Mark in Motion
The hero 8 is built from data. On load (about 3.5s) a soft cloud of ivory 0/1 glyphs drifts on the ultramarine field, streams into the logo's 8 laid on its side as an infinity sign (staggered arrivals), then turns a quarter turn about Z and stands up as the mark. The infinity forms at a scale that fits the frame's width and grows into the 8's scale as it turns, so neither is ever cropped. As bits land they change from glyphs into square pixels. Live, the 8 is a three-dimensional tube of square ivory dots on the exact logo curve (Gerono lemniscate, width 0.6 of height, tube radius 0.12 of half-height), shaded by one-bit dithering from a light at upper left, with loose dots orbiting. The two strands sit at different depths and the under-strand is cleared at the crossing, so the logo's over-under break appears in 3D. Dots flow continuously along the loop; a Signal Orange stream races ahead of them, and as it travels through a loop the matching phrase lights letter by letter, a soft orange highlight following the comet through the words. While the bits gather, the tagline decodes in step: each letter flickers as a 0 or 1 in its own width (so the phrase never reflows), then settles left to right over about 1.6s; the 8 turns gently in 3D; the cursor scatters nearby bits, which spring back. Each headline word change sends a brightness pulse through the 8, and the outcome line streams in word by word, sharpening out of a blur. The headline words still rise in on load. Canvas 2D, no library (about 5.6 KB gzipped with the hero script); 3,000 dots on phones, 5,400 on desktop; drawn at full device resolution (3x on iPhones) with dot size scaled to the mark, so a small 8 keeps the desktop's fine grain; paused off screen. Under reduced motion the finished 8 fades in (500ms opacity) and stays still, the outcome and the tagline show complete without decoding, and the headline word still cycles as an opacity-only crossfade, so the copy changes without movement.

## Do's and Don'ts

### Do:
- **Do** put ultramarine (#1f3fd1) on whole full-bleed sections or on small solid elements; one ultramarine field per page.
- **Do** separate consecutive white sections with a full-bleed 2px ink rule, and divide rows with 1px hairlines (#d3d6dd).
- **Do** set headlines in Archivo at weight 800 and 112 to 125% width with negative tracking, and body at normal width, 1.0625rem, line-height 1.6.
- **Do** keep every corner at 0px and every marker square (0.6rem status squares, 0.42rem bullets, 12px sequence nodes).
- **Do** draw every ordered process with the sequence line: one 2px rule, square nodes.
- **Do** show product capability as an illustrative sample table, labelled as illustrative.
- **Do** keep the tagline Intelligent Systems, Infinite Possibilities with the mark: in the hero as display type inside the 8's loops (decoded from bits, lit by the comet); everywhere else (footer, signatures) as a widely tracked uppercase label.
- **Do** honour reduced motion with gentler motion, not none: opacity fades and crossfades stay, all movement (rise, slide, spin, flow, scroll-driven reveals) goes.
- **Do** gate every hover style behind `@media (hover: hover) and (pointer: fine)` so taps on touch screens never leave a hover state stuck; give every pressable element a press state (buttons scale 0.97, tab labels 0.97, small controls 0.96 to 0.99).

### Don't:
- **Don't** use gradients except the horizon glows and showcase panels above; no glass cards, grain or elevation shadows. The one blur is the frosted sticky nav.
- **Don't** round corners, or use circles or dots as markers; the 8 is the only curve.
- **Don't** put icons in tiles or add illustration; the monoline 8 is the only graphic, and the only glyphs are the square-cap arrow, the select chevron and the plus/minus bars.
- **Don't** add eyebrows or kickers above headlines.
- **Don't** build hero-metric rows or stat counters, and never invent figures, clients or testimonials.
- **Don't** add a second typeface, a serif, or a mono for contrast.
- **Don't** add motion beyond the hero cycle, the sequence-line draw, the sample-table cascade, scroll reveals (sections rise in, product tables tilt up, the hero copy drifts and the 8 sinks on desktop) and hover feedback. Scroll motion uses native scroll-driven animations, so content stays visible where unsupported and under reduced motion.
- **Don't** recolour the mark outside ink, ultramarine, Night Ultramarine (dark mode), Deep Ultramarine (tone-on-tone) and white; the only orange on the mark is the travelling signal dot.
- **Don't** use Signal Orange for text, fields or more than one highlight per surface.
