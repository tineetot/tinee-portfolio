---
name: Pocket Desktop
description: A warm retro-desktop portfolio with cherry-red energy, ivory surfaces, and precise pixel character
colors:
  primary: "#b72d40"
  primary-hover: "#8e2638"
  primary-deep: "#702233"
  wallpaper: "#c63346"
  window-border: "#7d2838"
  surface: "#fff8e9"
  body-text: "#352025"
  accent-text: "#672331"
  titlebar: "#f7e8d2"
  divider: "#cda7a0"
  plain-divider: "#d9b8ad"
  peach: "#f2bb68"
  signal-red: "#f25563"
typography:
  display:
    fontFamily: "Pixelify Sans, sans-serif"
    fontWeight: 400
    lineHeight: 1.08
  body:
    fontFamily: "Nunito Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Pixelify Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.025em"
spacing:
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  7: "28px"
  8: "32px"
  12: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent-text}"
    padding: "6px 12px"
  welcome-window:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body-text}"
    rounded: "0px"
  window-bar:
    backgroundColor: "{colors.titlebar}"
    textColor: "{colors.accent-text}"
    height: "44px"
---

# Design System: Pocket Desktop

## Overview

**Creative North Star: "The Warm Pocket Desktop"**

Pocket Desktop is a warm first-boot experience: a cherry-red field, a small ivory application window, and restrained retro controls. The system feels personal and intentional rather than nostalgic costume; the desktop motif is limited to window chrome, square pixel ornaments, compact type, and a clear plain-view alternative.

The interface has one strong visual anchor at a time. The welcome window dominates first view, while the top identity and view-switch control remain legible on the surrounding desktop. Density is generous enough for recruitment-scale reading, and plain mode is equally designed rather than treated as an error fallback.

**Key Characteristics:**
- Cherry red is the environmental field; ivory carries the main reading surface.
- Pixel-display type marks identity and controls; rounded humanist text carries the body.
- Borders and square controls create structure without decorative depth.
- Responsive presentation preserves hierarchy instead of shrinking the desktop unchanged.

## Colors

The palette is cherry-red, cream, burgundy, and warm white, with ochre and signal-red accents used only as small window indicators.

### Primary
- **Pocket Cherry**: The main action red and brand field (`primary`).
- **Boot Wine**: Heading, heading-link, and hover state red (`primary-hover`).
- **Pressed Oxblood**: Dark structural line and inset state (`primary-deep`).

### Secondary
- **Wallpaper Cherry**: Full-screen environment behind the welcome and desktop states (`wallpaper`).
- **Signal Red**: Small window-tray indicator (`signal-red`).
- **Amber Signal**: Small warning-like window-tray indicator (`peach`).

### Interactive Pixel Sky
The interactive wallpaper uses the bundled `src/assets/sky/sky-red.jpg` pixel-art image (785 × 442). `PixelSky` renders it full-bleed with `cover`, pixelated resampling, and a 65% vertical position to keep the lumpy horizon in view. It appears behind the welcome and desktop content only, with no opacity, no pointer input, and hidden from assistive technology. Plain view remains ivory; the cherry-boop layer stays above the sky.

### Neutral
- **Ivory Paper**: Welcome, plain-view, and chip surfaces (`surface`).
- **Titlebar Cream**: Window-bar surface (`titlebar`).
- **Warm Body**: Primary body text (`body-text`).
- **Burgundy Detail**: Secondary text, labels, and window titles (`accent-text`).
- **Hairline Taupe**: Data-divider and section-rule color (`divider`).
- **Plain View Rule**: Longer content-section divider (`plain-divider`).

**The Window-Color Rule.** Red belongs in the field and controls; ivory owns reading surfaces. Do not invert an entire reading window to red.

## Typography

**Display Font:** Pixelify Sans (sans-serif fallback)
**Body Font:** Nunito Sans (sans-serif fallback)

The display face gives headings and controls a compact, soft-pixel voice. Nunito Sans keeps paragraphs, technical facts, and navigation comfortable and legible.

### Hierarchy
- **Display** (400 weight, 2rem–3.8rem clamp, 1.08 line-height): The personal name and prominent empty-state heading.
- **Headline** (400–700 across family weights, 1.875rem–2.5rem): Plain-view and secondary page headings.
- **Title** (400 weight, 1.125rem–1.25rem): Known-as line and window/content titles.
- **Body** (400–600 weight, 1rem–1.125rem, 1.75 line-height): Sentences and factual definitions, with a 65-character preferred maximum.
- **Label** (400 weight, 12px–14px, wide tracking): Uppercase section labels and compact desktop masthead text.

**The Two-Voice Rule.** Pixelify Sans is for display, titles, labels, and calls to action; Nunito Sans is for continuous reading and factual sentences.

## Interaction & Motion

The welcome name's visual letters respond individually to fine-pointer hover and keyboard focus with a slight in-place scale and signal-red color, using stepped transitions. The heading remains one accessible name. Buttons, chips, and compact labels use color-only feedback. Hover is never required to discover information, and reduced-motion settings remove movement and transitions.

On desktop-width screens, windows can be dragged by their title bars with mouse, touch, or pen. Their positions persist when minimized or maximized, and are re-clamped on resize so the title bar remains visible above the taskbar.

**The Cherry-Boop Rule.** In interactive view only, a left mouse click briefly pops a pixel-art cherry and four peach pixels at the click point. Cap the effect at five concurrent boops; never show it for touch, keyboard, reduced motion, or plain view.

## Layout

The desktop is a full-viewport field. On each scrolling main section, the masthead is positioned at the top of that section with `position: absolute`: 16px from the horizontal edges and 16px from the top, expanding to 32px horizontally and 24px from the top at desktop widths. It is not `position: fixed`. The welcome window is centered in the remaining space. The About window opens 56px right and 40px down from it on desktop, and uses the same responsive scale. When a window closes, the sky, masthead, desktop icons, and taskbar stay in place. On phones, the icons form a centered grid above the bottom taskbar. Plain mode is its own full-height ivory view with a 768px reading column.

On small screens, the masthead stays at the top of each mode, the window uses 16px side gutters, and data columns become stacked rows. Only the combined compact-screen rule (`max-width: 640px` and `max-height: 700px`) further reduces the boot screen's top and bottom padding and interior spacing; a width-only or height-only viewport does not activate that reduction. The same scroll surface uses a cream 10px-wide track and a 10px square thumb with a boot-wine rest state and a pressed-oxblood hover state.

**The Exclusive Plain-View Rule.** Every state keeps a visible mode-switch button in the same masthead position: interactive states switch to plain view, and plain mode replaces the boot screen and desktop entirely, omits Press Start, and switches back to the boot screen.

**The Section-Masthead Rule.** Keep mastheads as absolute top-of-section landmarks, not fixed browser overlays. Each mode owns its masthead within that mode's main section.

**The Compact-Screen Rule.** Reduce boot padding and interior spacing only when both compact constraints are true: a maximum width of 640px and a maximum height of 700px.

## Elevation & Depth

Depth is primarily tonal and structural: cream windows sit over cherry, 2px burgundy borders define chrome, and a diffuse shadow lifts the welcome window. The interface is not flat, but it avoids broad ambient shadows and uses tactile inset highlights instead of skeuomorphic gradients.

### Shadow Vocabulary
- **Window Lift** (`0 18px 48px rgba(87, 21, 34, 0.27)`): Lifts the ivory welcome window from the wallpaper.
- **Control Bevel** (`inset 1px 1px rgba(255, 255, 255, 0.50), inset -2px -2px rgba(112, 34, 51, 0.31)`): Gives primary buttons a shallow, pixel-like tactile edge.
- **Control Press** (`inset -1px -1px rgba(255, 255, 255, 0.50), inset 2px 2px rgba(112, 34, 51, 0.31)`): Inverts the bevel while a button is active.

**The Structural-Depth Rule.** Borders and tonal contrast establish hierarchy first; shadows appear only on the window and controls.

## Shapes

Pocket Desktop is square and hard-edged. The welcome window, window bar, chips, masthead button, and controls use square corners. The only recurring softened forms are the soft 4px pixel wallpaper fragments and the 10px window-tray dots, not border radii.

Thin 1px–2px borders carry most form boundaries. The window bar uses a 2px lower border, while reading and technology surfaces use 1px rules.

**The Square-Chrome Rule.** Preserve square containers and explicit hairline borders; do not introduce rounded cards or pill controls.

## Components

### Buttons
- **Shape:** Square, 2px burgundy border.
- **Primary:** Ivory text on pocket cherry; desktop padding is 12px 28px, full-width on mobile, 48px minimum height.
- **Hover / Focus:** Hover moves to boot wine; keyboard focus uses a 2px ring with 4px offset in the matching text or ivory color.
- **Active:** The inset bevel reverses on press.

### Chips
- **Style:** Ivory filling, 1px pocket-cherry border, burgundy text, 6px 12px padding.
- **Behavior:** Static technology tags; wrap in 8px gaps and never present as interactive controls.

### Cards / Containers
- **Corner Style:** Square (`0px`).
- **Welcome Window:** Ivory surface, 2px white outer edge, 2px window-border lower chrome, diffuse lift shadow.
- **Window Bar:** Cream titlebar, 44px minimum height, Pixelify title and three square indicators.
- **Desktop:** Keeps the sky, masthead, five shortcut icons, and taskbar visible while the welcome window is closed.

### Navigation
- **View Switch:** A compact masthead button in the same position in boot, desktop, and plain modes, with dark wine filling, 12px 16px padding, underlined ivory text, and visible hover/focus states.
- **Desktop Masthead:** Upper-left Pixelify identity, upper-right view switch, 16px–32px responsive gutters.

### Signature Component
**Welcome Window.** The window combines a compact `WELCOME` bar, oversized personal name, short role line, school and scholarship split, technology chips, and one primary action. Mobile keeps the same reading order and stacks the data split into rows.

**About Window.** A 640px reading window reuses the welcome chrome and taskbar icon, with a smaller Pixelify Sans heading and Nunito Sans biography. On phones it fills the welcome window's available width and keeps its title bar visible beneath the welcome window.

## Do's and Don'ts

### Do:
- **Do** keep the personal name as the strongest text in the welcome window.
- **Do** use the ivory surface for long reading and factual information.
- **Do** use 320px as the minimum viewport width and preserve 16px side gutters.
- **Do** move focus to the new view's main heading when switching modes, preserve Enter/Space starting behavior, and respect `prefers-reduced-motion`.
- **Do** return focus to the welcome.exe taskbar tab after closing the window and into the window after reopening it.

### Don't:
- **Don't** replace the square window chrome with rounded cards or pills.
- **Don't** use the cherry-red environment as the background for continuous body text.
- **Don't** add decorative brand logos or console emblems that the implementation does not contain.
- **Don't** introduce fabricated metrics, project claims, or contact details into the visual system or its copy.
