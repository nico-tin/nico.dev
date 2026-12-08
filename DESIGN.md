---
name: nico.dev
description: A Philippine komiks weekly as a portfolio: newsprint ground, black ink panels, one vermilion spot plate, four serialized project chapters.
colors:
  paper: "#e8e7df"
  paper-deep: "#dad9cf"
  ink: "#15120f"
  ink-soft: "#3a352f"
  vermilion: "#f04a2a"
  vermilion-text: "#b3240d"
  spot-yellow: "#f4c20d"
typography:
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 9.5vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0"
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0"
  title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0"
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tabular-nums"
  label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    lineHeight: 1.55
rounded:
  none: "0"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "72px"
  s9: "112px"
  gutter: "12px"
  rule: "3px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "8px 24px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.ink-soft}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 24px"
    height: "44px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  chapter:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  chapter-number:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    size: "56px"
  stack-tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  contact-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
---

# Design System: nico.dev

## Overview

**Creative North Star: "The Komiks Weekly"**

The site is one issue of a Philippine komiks weekly: a broadsheet where each project is a serialized chapter set in ruled ink panels on newsprint. It is flat, printed and loud in the display face, and quiet everywhere else. Color is rationed like a spot-colour print job: black ink on grey-white paper, one vermilion plate, one yellow field.

Density is moderate and structure is carried by rules, not by surfaces. Every container is a 3px ink-bordered panel with square corners and 12px white-paper gutters between panels. Halftone dots appear only inside the cover plate corner. Imagery is real screenshots and logos set into panels, never decoration.

The world is recognisable with content removed: panel rules, halftone corner, vermilion plate, condensed Anton capitals.

**Key Characteristics:**
- Newsprint paper ground, black ink, a single vermilion spot plate, yellow used sparingly.
- Anton capitals for every display role; Archivo for everything read.
- 3px ink rules and square corners; no radius anywhere.
- Flat at rest: depth comes from ink blocks and rules, not shadow.
- Chapter layouts vary per project inside one panel grammar.

## Colors

A spot-colour print palette: warm newsprint, near-black ink, vermilion and yellow plates.

### Primary
- **Vermilion Plate** (#f04a2a): the spot plate. Fields and large type only: the cover panel, the contact band, the chapter number block, the wordmark highlight. Ink text sits on it.
- **Vermilion Ink** (#b3240d): the text-safe companion (5.4:1 on paper). Small labels on paper only: fact headings (`dt`) and path labels.

### Secondary
- **Spot Yellow** (#f4c20d): the one-use accent. Only the IskoHanap chapter visual field.

### Neutral
- **Newsprint** (#e8e7df): page ground and chapter body.
- **Newsprint Deep** (#dad9cf): panel/image backing.
- **Ink** (#15120f): text, all rules, buttons, the About and footer bands, chapter visual wells.
- **Soft Ink** (#3a352f): secondary copy and the ink-button hover.

### Named Rules
**The One Plate Rule.** Vermilion is a field or large type, never small body text; small red text uses Vermilion Ink. Yellow appears as one field per page and nowhere else; skill headings on ink use vermilion.
**The Rule Is The Border Rule.** Separation is a 3px ink rule (1px inside fact grids), never a tint change or a shadow.

## Typography

**Display Font:** Anton (with Arial Narrow, sans-serif)
**Body Font:** Archivo Variable (with system-ui, sans-serif)

**Character:** Heavy condensed signboard capitals against a clean grotesque. Anton is only ever uppercase and weight 400.

### Hierarchy
- **Display** (400, clamp 3.5rem to 8.5rem, 0.98): the cover name, set on three stepped lines.
- **Headline** (400, clamp 2.5rem to 5rem, 0.98): section titles; the contact title scales to 5.5rem.
- **Title** (400, clamp 2rem to 3.5rem, 1): chapter names. Path titles use 1.75rem; the wordmark 1.75rem.
- **Body** (400, 1.0625rem, 1.55): running copy with tabular figures; lede 1.125 to 1.375rem at 500 weight, capped at 34ch to 62ch.
- **Label** (600 to 800, 0.9375 to 1.0625rem): nav, fact headings, path labels, stack tags, in sentence case.

### Named Rules
**The Capitals Stay Condensed Rule.** Only Anton is uppercase. Labels and navigation are sentence-case Archivo, never tracked-out small caps.

## Layout

A 12-column feeling built from fractional splits: cover 7fr/5fr, section heads 5fr/7fr, About 5fr/7fr, contact 7fr/5fr. Content sits in a `.wrap` capped at 1280px with a fluid edge of clamp(16px, 4vw, 48px). Spacing is a 4px-based scale (4, 8, 12, 16, 24, 32, 48, 72, 112); sections take 72px block padding, the dark About and contact bands 112px. Panel gutters are 12px.

The first viewport is a sticky 64px masthead over a vermilion cover panel and a Nobelaya screenshot panel, capped at 760px tall. Each chapter has its own arrangement inside one ruled-panel grammar: Nobelaya a wide plus tall panel with four fact columns; SAINTLINKZ facts running down the left beside a phone and desktop pair; IskoHanap a yellow logo plate beside its facts; DePinoyX the "Not my repository" role statement leading, then a wide prototype panel. Two chapters are inset by up to 96px from alternating sides. Below 1000px everything collapses to one column and facts to two; below 640px facts and skills go to one column and tall phone panels become a 240px 9:16 frame.

## Elevation & Depth

Flat by default. Depth is conveyed by ink wells (the dark chapter visual strip behind screenshots), 3px rules and full-bleed colour bands. There are no drop shadows on containers. State feedback is a 2px lift (`translateY(-2px)`) on buttons and links and a 1.02 image scale on panel hover. Focus is a 3px ink outline with a 6px vermilion halo (paper outline on dark bands).

### Named Rules
**The Flat-On-Paper Rule.** Containers never carry shadows; only motion and rules signal interaction.

## Shapes

Square. Every border radius is 0. Borders are 3px solid ink on panels, buttons and chapters, 2px on stack tags, 1px on internal fact dividers. The recurring silhouette is a ruled rectangle; the chapter number is a 56px square block. A halftone dot field (ink dots, 14px pitch, masked to fade) is bounded to the cover plate's bottom-right corner.

## Components

### Buttons
- **Shape:** square, 3px ink border, min height 44px (large 56px), padding 8px 24px (large 32px sides).
- **Ink:** ink fill, paper text; hover shifts to Soft Ink and lifts 2px.
- **Line:** transparent, ink text; hover fills ink with paper text (on the vermilion cover, the text becomes vermilion).
- **Active:** returns to rest position.

### Chapters (signature)
A ruled article: header row (vermilion number block, Anton name and tagline, link buttons), an ink well holding the screenshots in 12px gutters, then a four-up facts grid (The need, What it does, My part, Built with) with 1px dividers and Vermilion Ink headings. Layout varies per project; the grammar does not.

### Panels
3px ink border, Newsprint Deep backing, overflow hidden; image scales 1.02 on hover over .6s ease-out. In ink wells the border turns paper.

### Stack tags
2px ink outline, 2px by 8px padding, 0.9375rem at 600 weight, no fill.

### Navigation
Sticky ink-ruled masthead: Anton wordmark with a vermilion plate behind "nico", issue line centred, four anchor links with a 3px ink underline that wipes in from the left on hover. The issue line hides under 1000px.

### Contact links
Full-width ink blocks with paper text on the vermilion band; hover lifts 2px and inverts to paper with ink text.

## Do's and Don'ts

### Do:
- **Do** use Anton uppercase at weight 400 for display and name roles only.
- **Do** separate content with 3px ink rules and 12px gutters.
- **Do** keep vermilion to fields and large type; use #b3240d for small red text.
- **Do** vary a chapter's panel composition while keeping the ruled panel grammar.
- **Do** keep entrance motion to the one-time cover strike and scroll reveals, ease `cubic-bezier(.16, 1, .3, 1)`, with reduced-motion respected.

### Don't:
- **Don't** round corners.
- **Don't** put drop shadows on containers or cards.
- **Don't** use halftone anywhere but inside the cover plate and panel corners.
- **Don't** use dark terminal styling or a cream editorial serif look; this world is newsprint and ink.
- **Don't** set small text in #f04a2a.
