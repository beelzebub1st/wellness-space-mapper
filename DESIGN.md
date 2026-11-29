---
name: Wellness Tech
description: Clinical Atelier Wall — photography-led facility experience with brass filament accents
world: "seed:8a3c91980fa34bf5"
colors:
  ink: "#07131C"
  ocean: "#0C2433"
  ink-soft: "#1A3344"
  mist: "#A7C0D1"
  stone: "#E8E2D6"
  paper: "#F4F0E8"
  brass: "#B8924A"
  brass-deep: "#8F7035"
  signal: "#C45C4A"
  cta-ink: "#FAF8F4"
typography:
  display:
    fontFamily: "Literata, Gelasio, ui-serif, Georgia, serif"
    fontSize: "clamp(2.75rem, 6.5vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Literata, Gelasio, ui-serif, Georgia, serif"
    fontSize: "70px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Literata, Gelasio, ui-serif, Georgia, serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.018em"
  body:
    fontFamily: "Sora, Noto Sans Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.01em"
  lead:
    fontFamily: "Sora, Noto Sans Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.012em"
  label:
    fontFamily: "Sora, Noto Sans Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.2em"
  nav:
    fontFamily: "Sora, Noto Sans Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
  wordmark:
    fontFamily: "Sora, Noto Sans Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  hairline: "2px"
  sm: "2px"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.55rem"
  md: "1.1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "4rem"
  gutter: "2rem"
  content-max: "90rem"
  chamber-max: "1600px"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.brass-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.5rem"
  button-ghost:
    backgroundColor: "color-mix(in srgb, #07131C 45%, transparent)"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.5rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.stone}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.5rem"
  button-explore:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.cta-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    height: "29px"
    padding: "0"
  button-data-room:
    backgroundColor: "transparent"
    textColor: "{colors.cta-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    height: "29px"
    padding: "0"
  floor-toggle-active:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "0.75rem 1.25rem"
  floor-toggle-idle:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "0.75rem 1.25rem"
  room-card:
    backgroundColor: "{colors.ocean}"
    textColor: "{colors.ocean}"
    rounded: "{rounded.sm}"
    padding: "0"
  input-field:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    typography: "{typography.nav}"
    padding: "0.25rem 0.5rem"
  nav-link-active:
    backgroundColor: "transparent"
    textColor: "{colors.brass}"
    typography: "{typography.nav}"
    padding: "0.25rem 0.5rem"
---

# Design System: Wellness Tech

## Overview

**Creative North Star: "Clinical Atelier Wall"**

The site is a photography atelier for a longevity institute: one full-bleed room photograph is the first viewport’s architecture; brand lettering sits in the image like engraved gallery titles. Below, visitors walk a horizontal room rail of real facility photography. Quiet ink grounds hold denser content. Brass filament marks the only warm accent for actions.

Literata carries clinical publishing gravity; Sora keeps UI chrome precise. WebGL aurora supplies atmosphere behind photography — it never replaces the photo or the wordmark. Investor and admin surfaces stay Operate mode inside the same palette, not a second brand.

Confirmed rejections: flat clinical SaaS hero-plus-card-grid; purple SaaS gradients; cream-and-terracotta wellness cliché; Inter/Outfit as the UI face.

**Key Characteristics:**
- Abyssal dark ground with mist secondary type and brass as sole warm accent
- Literata display + Sora UI pairing
- Measured chamber first viewport (1280×720 aspect) with reception plates + depth axis + rail peek
- Three.js aurora / pointer currents as signature atmosphere
- Hairline geometry (≈2px) and tonal borders over soft card chrome
- Room rail snap units with stone placards after the dive

## Colors

Abyssal cold ground with one warm lamp: brass is the only action accent; mist is marine snow for secondary voice.

### Primary
- **Brass Dive Lamp** (`#B8924A`): Primary CTAs, active nav underline, active depth tick, rail accents, databank rules. Rarity is the point — brass marks action and focus, not fills.
- **Brass Deep** (`#8F7035`): Pressed / hover primary, mono room codes on stone placards.

### Secondary
- **Mist Marine Snow** (`#A7C0D1`): Secondary type on dark, idle depth labels, soft chrome separators, aurora particle tint.

### Neutral
- **Ink Abyss** (`#07131C`): Body ground, chamber frame, deepest overlays.
- **Ocean Chamber** (`#0C2433`): Primary dark field, room-card shells, chord washes.
- **Ink Soft** (`#1A3344`): Soft dark panels, ghost-button hover, idle hover washes.
- **Stone Reading** (`#E8E2D6`): Primary type on dark, body default text color.
- **Paper Elevated** (`#F4F0E8`): Light placard / Operate reading surfaces.
- **CTA Ink** (`#FAF8F4`): Lettering on solid brass Explore strip and outlined Data Room strip.
- **Signal** (`#C45C4A`): Errors only — never decorative.

### Named Rules
**The One Lamp Rule.** Brass is the sole warm accent for actions, focus rings, and active depth. Do not introduce a second accent hue on facility surfaces.

**The Abyss Ground Rule.** Facility pages open on ink/ocean, not paper. Stone/paper appear as reading inserts (placards, databank), not as the first-viewport field.

## Typography

**Display Font:** Literata (with Gelasio, ui-serif, Georgia)
**Body Font:** Sora (with Noto Sans Display, ui-sans-serif, system-ui)
**Label/Mono Font:** Sora uppercase labels; `ui-monospace` for room codes and sqft only

**Character:** Literata is clinical publishing — gallery placards and the tagline headline. Sora is modern Operate clarity: nav, offers, CTAs, meta. The pairing refuses default SaaS stacks.

### Hierarchy
- **Display** (600, `clamp(2.75rem, 6.5vw, 5.25rem)`, 1.02 / −0.025em): Large facility titles outside the measured chamber.
- **Headline** (400, 70px / clamp on small, 1.05 / −0.02em): Chamber tagline “Intelligent Health. Limitless You.” in Literata on stone.
- **Title** (500, `clamp(1.85rem, 3.2vw, 2.75rem)`, 1.15): Section titles such as floor wing names.
- **Lead** (400, `clamp(1.05rem, 1.5vw, 1.2rem)`, 1.7, max ~62ch): Supporting offers on secondary heroes.
- **Body** (400, 0.98rem, 1.7, max ~65ch): Floor descriptions and reading copy; mist on dark, ocean on paper.
- **Label / Meta** (500, ~0.68rem, 0.2em, uppercase): Pillars, CTA strips, floor toggles, type-meta.
- **Nav** (600, 13.5px, 0.14em, uppercase): Header links — mist idle, brass + underline active.
- **Wordmark** (700, 16px, 0.18em, uppercase): “Wellness Tech” in Sora beside the brass mark disc.

### Named Rules
**The Two-Face Rule.** Literata for display/title/headline only; Sora for all UI chrome. Do not invert the pairing.

**The Placard Case Rule.** Controls and meta speak in spaced uppercase Sora; the tagline headline stays sentence-case Literata.

## Layout

The flagship first viewport is a measured **Depth Chamber** frame: `aspect-ratio: 1280 / 720`, max width `1600px`, centered on ink. Regions are percentage-placed from the approved comp (header, wordmark, nav, headline, offer, CTAs, reception plates, depth axis, room-rail peek). Below the fold, content uses `max-width: 90rem` with `1rem` / `2rem` gutters and section padding ≈ `4–5rem`.

Desktop (≥1280px) keeps the chamber topology fluid across ~1280–1600 without fixed-px overflow. Below ~900px the chamber becomes portrait (`9 / 16`, min-height `100svh`): type tightens, CTAs sit side-by-side near 72% depth, plates dim slightly, depth axis hugs the right edge — topology preserved, not a separate mobile invention.

Floor exploration: title + description row, floor toggle, then a bordered `floor-shell` holding the snap room rail. Spacing rhythm favors `0.55rem` chrome gaps, `1.1rem` rail gaps, and generous section air.

### Named Rules
**The Chamber Topology Rule.** First-viewport regions stay percentage-relative to the 1280×720 frame. Do not rebuild the hero as a stacked marketing column on desktop.

## Elevation & Depth

Depth is tonal and photographic, not Material shadow stacks. The chamber uses ink ground, ocean plates, radial mist overlays, and WebGL aurora (mix-blend-screen) that intensifies with depth stage. Brass glow appears on active depth ticks and primary button hover — lamp light, not card lift.

Room cards lift slightly on hover (`translateY(-3px)` + soft dark umbra). Floor shells use a deep ambient shadow and a hairline brass border. Chord washes layer indigo/mist/brass radial gradients behind exploration — atmosphere at section breaks, never glassmorphism chrome.

### Shadow Vocabulary
- **Lamp hover** (`0 14px 36px -16px rgba(184, 146, 74, 0.7)`): Primary button rest; deepens on hover.
- **Room lift** (`0 22px 50px -28px rgba(0, 0, 0, 0.85)`): Room card hover only.
- **Floor shell** (`0 40px 90px -48px rgba(0, 0, 0, 0.95)`): Explorer shell rest.
- **Depth pulse** (animated brass glow on Explore strip while diving): Dive-computer feedback, not permanent elevation.

### Named Rules
**The Tonal Depth Rule.** Prefer ink/ocean layering, photography, and aurora over multi-layer drop shadows. Shadows answer to interaction or shell containment.

## Shapes

Form language is hairline and almost square: `2px` radius on buttons, shells, room cards, and toggles. Circles are reserved for the wordmark disc and active depth tick. Borders are brass or mist at low opacity (`color-mix` ~20–55%), never heavy outlines. Room-rail peek cells use flush vertical rules; the active cell alone takes a brass border frame.

Clipping follows the chamber and plate frames (`overflow: hidden`); reception plates use `object-fit: contain` anchored right so the photo reads as a porthole into the lounge.

### Named Rules
**The Hairline Geometry Rule.** Default radius is 2px. Do not drift toward large rounded cards or pill clusters on facility surfaces.

## Components

### Buttons
- **Shape:** Hairline corners (2px)
- **Primary (`btn-primary`):** Brass fill, ink type, uppercase spaced label, lamp shadow; hover → brass-deep
- **Ghost (`btn-ghost`):** Brass-tinted border on translucent ink; hover → ink-soft fill, full brass border
- **Explore strip:** Full-width brass bar, 29px tall, `#FAF8F4` type — chamber primary CTA; brightness lift on hover; depth-pulse while diving
- **Data Room strip:** Stone outline, transparent fill, matching height — secondary path to investors
- **Focus:** `2px solid brass` outline, `3px` offset globally

### Floor Toggle
- **Style:** Inline segmented control, brass/40 border, shared hairline shell
- **Active:** Brass fill, ink uppercase label
- **Idle:** Transparent, mist type; hover ink-soft

### Cards / Containers
- **Room card:** Ocean shell, brass/30 border, 2px radius; photo 4:3 with ink gradient; stone/paper placard band for name, device, sqft, access
- **Floor shell:** Chord-wash interior, brass/28 border, deep ambient shadow
- **Pillar chip:** No card chrome — mist uppercase with a small rotated brass diamond

### Inputs / Fields
- **Style:** Ink fill, brass/35 border, stone text, 2px radius (Operate / admin)
- **Focus:** Brass border (outline none + border shift)
- **Databank tables:** Brass-tinted cell rules; ocean header row; paper zebra on light reading

### Navigation
- **Chamber nav:** Right-aligned uppercase Sora; mist idle → stone hover; active = brass + underline (offset 5px)
- **Wordmark:** Brass ring + filled disc mark + “Wellness Tech” spaced uppercase — header only in the first viewport

### Depth Axis (signature)
- Vertical mist→brass→mist hairline; Surface / Floor 1 / Floor 2 ticks
- Active tick: brass label + 6px brass orb with soft lamp glow
- Dive cycles stages; aurora opacity and plate transform damp with stage

### Room Rail (signature)
- Horizontal mandatory snap; each unit `min(82vw, 24rem)`; brass scrollbar thumb
- Chamber peek strip sits on the fold as a living wall preview into `#floors`
- Hover scales photography gently; reveal-up / rail-in entrance respects reduced motion

### Aurora Field (signature)
- Three.js canvas: constellation lines, drift orbs, soft ribbon, brass sparkles; pointer currents damp toward cursor
- Fog color ink; lights brass + cool mist; `mix-blend-screen` over the chamber
- Static / reduced when `prefers-reduced-motion`

## Do's and Don'ts

### Do:
- **Do** open facility surfaces on ink/ocean with Literata headline and Sora chrome.
- **Do** keep brass as the only warm action accent (One Lamp Rule).
- **Do** preserve chamber percentage topology and the depth axis + rail peek in the first viewport.
- **Do** snap room photography as whole units; lead with real facility plates.
- **Do** honor `prefers-reduced-motion` (static aurora, no Ken Burns, no copy blur reveals).

### Don't:
- **Don't** rebuild the first viewport as a card grid, stats strip, or stacked marketing column on desktop.
- **Don't** introduce purple SaaS fills, cream-terracotta clichés, or a second accent hue beside brass.
- **Don't** use Inter, Outfit, or system-ui as the display or primary UI face.
- **Don't** float badges, stickers, or detached promo chips on the reception photography.
- **Don't** soften facility geometry into large radii or pill clusters.
