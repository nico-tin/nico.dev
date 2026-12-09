---
name: nico.dev
description: A darkroom contact sheet as a portfolio: near-black ground, off-white ink, one neon pink, four real projects printed as frames and enlarged into chapters.
colors:
  ground: "#0b0a0c"
  ground-raised: "#141217"
  ground-deep: "#060507"
  ink: "#efeae4"
  ink-muted: "#a39ca3"
  neon-pink: "#ff2e93"
  soft-pink: "#ffb3d6"
  hairline: "rgba(239, 234, 228, 0.22)"
typography:
  display:
    fontFamily: "Anybody Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 10.4vw, 9rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Anybody Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Anybody Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.7vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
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
components:
  button-pink:
    backgroundColor: "{colors.neon-pink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "8px 24px"
    height: "44px"
  button-pink-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 24px"
    height: "44px"
  button-line-hover:
    textColor: "{colors.soft-pink}"
  frame-card:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.none}"
  contact-link:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  contact-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  stack-tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1px 12px"
---

# Design System: nico.dev

## Overview

**Creative North Star: "The Darkroom Contact Sheet"**

The site is a sheet of four frames of real work printed side by side, then each frame enlarged into a chapter. The ground is almost black, the type is off-white, and one neon pink carries every moment of heat. Structure comes from 1px hairlines and square corners, not from surfaces. Screenshots are the content; the interface recedes around them.

Density is moderate and the edges are held: a single `.wrap` container (max 1320px plus a fluid 16 to 56px edge) frames every section so left and right margins match. Display type is extended, uppercase and tightly tracked; body type is a quiet grotesk. Color is rationed: pink appears on the one outlined word, the pink plate sections, hover states, rules and mono codes, and on little else.

The world survives with content removed: black ground, hairline rules, extended capitals, a pink plate. It is a contemporary brutalist editorial that avoids the dark-terminal and glowing-gradient developer portfolio.

**Key Characteristics:**
- Near-black ground, off-white ink, one neon pink and one soft pink; no gradients, no glass.
- Square corners everywhere; borders are 1px hairlines, 1px ink for chapter rules.
- Extended uppercase display (Anybody at 130 to 140% width) against a plain grotesk body.
- Real screenshots shown as frames; dim, pink-multiplied until hovered or focused.
- Motion is a load entrance plus quiet hover prints; fully still under reduced motion.

## Colors

A dark ground with warm off-white ink and a single saturated pink, plus a pale pink for secondary highlights.

### Primary
- **Neon Pink** (#ff2e93): the outlined surname, primary button fill, the contact plate, mono frame codes, fact labels, selection and scrollbar. About 6:1 on the ground.
- **Soft Pink** (#ffb3d6): focus outlines, chapter taglines, hover text, the grease-pencil circle, skill group titles.

### Neutral
- **Ground** (#0b0a0c): page, masthead (at 96% opacity) and text on pink fills.
- **Ground Raised** (#141217): frame cards, screenshot panels.
- **Ground Deep** (#060507): the contact strip's backing.
- **Ink** (#efeae4): body text, borders on outline buttons, chapter top rules, button hover fill.
- **Ink Muted** (#a39ca3): secondary copy, edge codes, footer; 7:1 on the ground.
- **Hairline** (rgba(239, 234, 228, 0.22)): dividers, card borders, tag borders.

### Named Rules
**The One Pink Rule.** Neon pink is the only saturated hue. Soft pink supports it; no third accent exists.
**The Pink Plate Rule.** A full-bleed pink field is reserved for the contact section and the IskoHanap logo plate. Text on a pink field is ground-colored, never ink or pink-soft.

## Typography

**Display Font:** Anybody Variable (with Arial Narrow, sans-serif), set at width 130 to 140%
**Body Font:** Hanken Grotesk Variable (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono 400 (with ui-monospace)

**Character:** A stretched, heavy poster face over a neutral reading grotesk. The mono appears only as print-edge codes and frame numbers.

### Hierarchy
- **Display** (800, clamp(2.75rem, 10.4vw, 9rem), 0.88): the three-line name on the cover; width 140%, -0.03em. Chapter names use clamp(2.25rem, 7.4vw, 6.5rem) at 0.9.
- **Headline** (800, clamp(2.25rem, 6vw, 5rem), 0.95): section titles (Four projects, About); the contact headline uses clamp(2.25rem, 5.6vw, 5rem).
- **Title** (800, clamp(1.5rem, 3vw, 2.5rem), 1): path-so-far roles.
- **Body** (400, 1.0625rem, 1.6): running text; 1rem under 640px. Lede runs clamp(1.1875rem, 1.7vw, 1.5rem) at 1.4, capped at 36ch; sections cap prose at 40 to 62ch.
- **Label** (400, 0.75rem, uppercase where used): mono edge codes on frames and the masthead line.

### Named Rules
**The Stretch Rule.** Only the display face is uppercase and extended. Body copy is never uppercase and never stretched.
**The Tabular Rule.** Numerals are tabular (set on body).

## Layout

One 12-column grid on the cover (24px column gap); every other section is a two-column split on a 5fr/7fr or 4fr/8fr proportion that collapses to one column at 1000px. All sections sit inside `.wrap`: max-width 1320px plus a fluid edge of clamp(16px, 4vw, 56px) on each side, so margins are equal. Spacing is a 4px-based scale (4, 8, 12, 16, 24, 32, 48, 72, 112); sections pad with 72px or 112px, chapters are separated by 112px. The cover name steps in on line two (1.2em indent, 0.6em under 1000px). Each chapter has its own composition (wide plus phone, facts-left, plate-beside-facts, role-statement-first) so the sheet does not repeat. Breakpoints: 1000px (columns collapse, strip becomes two-up) and 640px (type scale and stretch reduce, phone shots fixed at 240px, skill rows stack). The masthead is sticky at 60px tall.

## Elevation & Depth

Flat. Depth is carried by hairlines, tonal steps (ground, raised, deep) and the pink multiply tint on unhovered frames. There are no ambient shadows. The only shadow in the build is a hard offset on button and contact-link hover (see not-canonized note in Don'ts), and a text glow on the outlined word.

### Named Rules
**The Hairline Rule.** Separation is a 1px rule, never a fill or a blur.

## Shapes

Square. Radius is 0 on every control, card, tag, panel and image. Borders are 1px; the outline word uses a 2px text stroke; the grease-pencil mark is a 3px round-capped stroke, the one hand-drawn line in the system. Frames are 4:3 crops of the top-left of each screenshot; wide chapter images may crop to 21:9 or 16:10; phone shots keep 9:16.

## Components

### Buttons
- **Shape:** square, 44px min height (56px large), 1px ink border, weight 800.
- **Primary (pink):** neon-pink fill, ground text, padding 8px 24px (large 32px side).
- **Line:** transparent, ink text and border.
- **Hover / Focus:** lifts up-left by 3px; pink fill turns ink; line border turns pink with soft-pink text. Active settles flat. Focus is a 2px soft-pink outline, 4px offset (ground outline on the pink contact plate).

### Frame (contact strip)
Four-up strip on the deepest ground with 12px gutters. Each frame is a raised card with a mono edge row (number left, project name uppercase right) over a 4:3 image, greyscale and pink-multiplied at rest. Hover or focus: border turns pink, card lifts 6px, image returns to full color and scales 1.03. Under `hover: none` the image shows in full color.

### Chapters
Top rule 1px ink; mono frame line in pink, display-scale name, soft-pink tagline, action buttons, then a definition list of facts (pink bold terms on 1px hairline rows). Stack tags are square hairline chips that turn pink-bordered on hover.

### Navigation
Sticky masthead on near-black with hairline underline: wordmark "nico.dev" (display face, "nico" in pink), muted mono affiliation line, text links with a 2px pink underline that scales in from the left on hover. Affiliation line hides under 1000px.

### Contact Links
Ground-filled bars on the pink plate, ink text, a square-capped arrow; hover lifts and fills ink with ground text.

### Grease-Pencil Mark
A single SVG scribble in soft pink circling frame 1, with a mono "start here" note. It draws once on load; it is the only hand-drawn element.

### Motion
Entrance: the three name lines print up through a clip (1s, ease `cubic-bezier(.16, 1, .3, 1)`), the outlined word flickers once, the side column and strip rise at 0.5s, the pencil draws at 1.5s. Sections below reveal with a 28px rise over 0.7s on scroll. Under reduced motion everything is shown static.

## Do's and Don'ts

### Do:
- **Do** keep every section inside `.wrap` so left and right edges are equal.
- **Do** use ground-colored text on pink fills and pink or soft-pink on the dark ground only.
- **Do** keep corners square and separation to 1px hairlines.
- **Do** set display type in Anybody 800, uppercase, extended, with negative tracking.
- **Do** show real screenshots in frames; keep them dim and pink-tinted until engaged.
- **Do** space everything from the 4px scale tokens.

### Don't:
- **Don't** add gradients, glass, rounded cards or generic icon tiles.
- **Don't** add a second accent hue.
- **Don't** write body copy in the display face or uppercase.
- **Don't** reach for the dark-terminal or glowing-gradient developer look.
- **Not canonized (defects the build carries):** the neon text-shadow glow on the outlined word, the hard offset box-shadows on button and contact-link hover, and the pink uppercase mono lines above chapter names, skills and path rows that behave like eyebrows. Future surfaces should not copy them.
