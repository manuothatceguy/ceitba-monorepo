---
name: CEITBA
description: The student platform of CEITBA, built on ITBA's real academic data.
colors:
  navy-board: "#0F1F38"
  brand-blue: "#1A3C6E"
  ramp-1: "#34588C"
  ramp-2: "#5E7CAA"
  ramp-3: "#93A9C9"
  ramp-4: "#C9D5E6"
  ramp-5: "#EEF2F8"
  sheet: "#FFFFFF"
  ink: "#0F1F38"
  muted: "#556173"
  rule: "#DCE2EB"
  conflict-red: "#B3311A"
  conflict-red-soft: "#FBEFEC"
  unlocked-green: "#1E7A4C"
  unlocked-green-soft: "#E8F3EC"
  night-board: "#07101E"
  night-raised: "#0B1729"
  night-sheet: "#0F1F38"
  night-tint: "#132B4F"
  night-rule: "#26405F"
  night-ink: "#EEF2F8"
  night-muted: "#9AA8BC"
  night-link: "#C9D5E6"
  night-conflict: "#F08A76"
  night-unlocked: "#6FCF9B"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 800
    lineHeight: 1.15
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.25
    fontVariation: "'wdth' 112"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  gutter-mobile: "16px"
  sheet-inset: "32px"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.navy-board}"
  button-outline:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.brand-blue}"
    rounded: "{rounded.none}"
    height: "44px"
  button-accent:
    backgroundColor: "{colors.ramp-4}"
    textColor: "{colors.navy-board}"
    rounded: "{rounded.none}"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.conflict-red}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    height: "44px"
  input:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "44px"
  badge-conflict:
    backgroundColor: "{colors.conflict-red}"
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  toggle-active:
    backgroundColor: "{colors.navy-board}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
---

# Design System: CEITBA

Scope: the student side of `apps/web`. It supersedes `docs/EDITORIAL_UI_SYSTEM.md` there
(`docs/adr/0005-student-visual-system.md`). Staff screens share these tokens and still follow the editorial doc's
admin layout rules until the redesign reaches them. Product truth is in `PRODUCT.md`; the approved prototypes are in
`docs/design/student-redesign/`.

## Overview

**Creative North Star: "The Student Planner"**

A precise working tool for a student with one job to finish. Real subject codes, real times and real prerequisites
are the content, set in type that is heavy and wide where it names things and quiet where it describes them. The
page is a white sheet laid on a navy board, the way a planner page sits in its cover, and the tools are tabs on the
edge of that board.

Density is high but ordered: rules (1px lines) separate rows instead of cards boxing them. Color is the brand blue
and white, nothing else, and state is stamped on the object it belongs to, never shown as a generic banner when the
object itself can carry it.

**Key Characteristics:**
- Blue and white only; red and green appear only as state.
- Hierarchy from the type scale, not from boxes, shadows or color.
- Square corners and flat surfaces.
- Monospace with tabular numbers for codes, times and counts, so they line up.
- Equal care for phone and desktop: a bottom bar on the phone, a tab rail on desktop.

## Colors

The brand blue in seven steps, white, and two state colors.

### Primary
- **Navy Board** (#0F1F38): the shell. Desktop board behind the sheet, mobile header and bottom bar, active tab,
  selected toggle, the warning badge, and the ink color of all text.
- **Brand Blue** (#1A3C6E): primary buttons, links, outline buttons, the one main action of a view.

### Secondary
- **The Ramp** (#34588C, #5E7CAA, #93A9C9, #C9D5E6, #EEF2F8): the steps between navy and white. The desktop tabs
  walk down it one step per tab. #5E7CAA is the input border and the switch knob (it keeps 3:1 against white),
  #93A9C9 the inactive bottom-bar label and the dashed empty-state frame, #C9D5E6 the accent button and
  secondary class blocks, #EEF2F8 hover and info backgrounds.

### Neutral
- **Sheet** (#FFFFFF): the page and every surface on it. There is no off-white ground.
- **Ground** (#EEF2F8, `page-bg`, `ramp-5`): table headers, code blocks and inset panels. Never a page background.
- **Ink** (#0F1F38): body text and headings.
- **Muted** (#556173): metadata, captions, secondary labels (6.3:1 on white).
- **Rule** (#DCE2EB): dividers between rows, card and table borders.

### State
- **Conflict Red** (#B3311A, soft #FBEFEC): errors, failed actions, a schedule clash ("Choque"), destructive buttons.
- **Unlocked Green** (#1E7A4C, soft #E8F3EC): approved subjects, a subject that unlocks, success.

### Dark theme
The board goes darker and the sheet becomes navy: board and page **#07101E**, raised sections **#0B1729**, sheet
(cards, inputs, menus, dialogs) **#0F1F38**, tinted fills **#132B4F**, rules **#26405F**, ink **#EEF2F8**, muted
**#9AA8BC**, links and active marks **#C9D5E6**, conflict **#F08A76**, unlocked **#6FCF9B**. The primary button
fills with #34588C so it stays visible on the navy sheet. In Tailwind these are the `night-*` tokens used with
`dark:` variants.

### Named Rules
**The Two Colors Rule.** Blue and white are the whole palette. Amber, cream and any other hue are out. Red and
green may appear only to mark a state, never as decoration or category color.

**The Stamp Rule.** A state sits on the object it describes: the "Choque" stamp on the clashing class, the green
border on the subject that unlocks. Use a page-level alert only when no object can carry it.

## Typography

**Display and body font:** Archivo (with system-ui), loaded with its width axis (75–125) and weights 400–800.
**Data font:** JetBrains Mono (with ui-monospace), tabular numbers.

**Character:** one grotesk doing two jobs. Wide and heavy (`wdth` 112, weight 800) it names pages and sections;
at normal width and weight 400 it carries the text. The mono face is reserved for data a student scans in columns.

### Hierarchy
- **Display** (800, 3rem, 1.05): rare page titles on desktop (`text-display`).
- **Headline** (800, 2.125–2.5rem, 1.1–1.15): page titles (`text-h1`, `text-h2`). The prototypes use 34px on
  desktop and 25px on the phone.
- **Title** (800, 1.375–1.75rem, 1.2–1.25): section headings and dialog titles (`text-h3`, `text-h4`).
- **Subtitle** (800, 1.0625rem, 1.3): small section headings on the phone (`text-h5`).
- **Body** (400, 1rem, 1.6): text, at most about 70ch per line (`text-body`). `text-body-sm` (14px, 1.5) for rows,
  captions and table cells.
- **Label** (600–700, 0.75–0.9375rem): button labels (semibold 15px), badges (bold 12px). Sentence case, no
  letter-spacing, no uppercase.
- **Data** (JetBrains Mono 400–600, tabular): subject codes (`72.11`), times (`08:00–11:00`), counts
  (`12 archivos`), dates in compact chips.

`font-display` adds the width axis (`index.css`); `font-mono` adds tabular numbers.

### Named Rules
**The Scale Not Boxes Rule.** If two things need to differ in importance, change their size or weight. Do not add a
card, a background or a shadow to make the difference.

**The Mono Means Data Rule.** Monospace is for codes, times and counts only. It is never a label style, an eyebrow
or a button face.

## Layout

- **Phone:** 16px side gutters, a 60px navy header (brand on the left, avatar or "Ingresar" on the right) and a 64px
  navy bottom bar. Content scrolls between them. Rows are at least 52px tall; every touch target is at least 44px.
- **Desktop:** a navy board fills the left of the window; the white sheet sits on it, 32px in from its edge and 76px
  from the top, with the brand above it. The right edge holds the utility corner (language, theme, avatar) and,
  below it, the tab rail. The sheet uses a two-column grid when the content asks for it (main column plus side
  column, about 704px and the rest at 1440px wide).
- **Rhythm:** rows are separated by a 1px rule with 8–10px of padding; sections are separated by space (24–26px)
  and their heading, not by boxes.

## Elevation & Depth

Flat. Depth comes from the board-and-sheet layering and from the type scale. Cards have no shadow (`shadow-card` and
`shadow-card-hover` resolve to `none`). One shadow exists, for what floats over the page.

### Shadow Vocabulary
- **Overlay** (`box-shadow: 0 1px 2px rgba(15,31,56,.08), 0 8px 24px rgba(15,31,56,.16)`, class `shadow-overlay`):
  menus, dropdowns, popovers, toasts and dialogs. On the dark theme it uses black at higher opacity.

### Named Rules
**The Flat Sheet Rule.** Nothing on the sheet casts a shadow. If it floats over the sheet, it uses the overlay
shadow; otherwise it uses a rule or nothing.

## Shapes

Square corners everywhere (`rounded-card` is 0). Borders are 1px rules for structure and 1.5px strokes for controls
(inputs, outline buttons, toggles, subject nodes). Full rounding is kept only for avatars, the switch and small
status dots. Dashed strokes mean "not there yet": an empty slot, a locked subject.

## Components

### Buttons
Square, 44px tall, Archivo semibold 15px in sentence case (`buttonClass`).
- **Primary:** brand blue fill, white text; hover navy. Dark theme: #34588C fill.
- **Outline:** 1.5px brand blue stroke and text on white; hover #EEF2F8. Dark: #C9D5E6 stroke and text.
- **Ghost:** muted text, hover #EEF2F8, for cancel and low-emphasis actions.
- **Accent:** #C9D5E6 fill with navy text, a second strong action next to the primary one.
- **Danger / dangerGhost:** conflict red fill with white text, or red text with a soft red hover.
- **Pressed (toggle chip):** navy fill, white text.

### Inputs / Fields
Square, 44px, white, 1.5px #5E7CAA stroke, primary stroke and ring on focus, conflict red stroke when invalid. Dark:
navy sheet fill with the same ramp stroke.

### Tabs, toggles and switch
- **Tabs:** Archivo semibold 14px, muted when inactive; the active tab turns ink, extra-bold, with a 3px navy bar
  under it. Counts use the mono face.
- **ToggleGroup:** joined segments in a 1.5px navy frame, or separate square chips; the active option fills navy.
- **Switch:** a pill; off is a white track with a #5E7CAA stroke and knob, on is a brand blue track with a white
  knob.

### Badges
Square, Archivo bold 12px, sentence case. `danger` is the solid red stamp ("Choque"), `warning` solid navy,
`success` green on soft green, `info` blue on #EEF2F8, `accent` white on #34588C, `neutral` outlined.

### Alerts, toasts, empty and error states
- **Alert:** a 4px bar on the left in the tone's color over a soft fill (red, green, or #EEF2F8 for info, with a
  navy bar for warning, which no longer has amber). Text stays ink.
- **Toast:** white, 1px rule, 4px tone bar on the left, overlay shadow.
- **Empty state:** a dashed #93A9C9 frame with a heading, one line of what will appear and the first step as a
  button. No illustration.
- **Error state:** the red-barred block on a soft red fill, a stroke alert icon, a human message and "Reintentar"
  as a primary button.
- **Skeleton:** a #E8EDF4 to #F3F6FA shimmer (dark: #13284A to #1A3358); it stops under reduced motion.

### Dialog
White sheet with a 1px rule and the overlay shadow over a navy scrim at 50%. Title in the Title style.

### Navigation
- **Desktop tab rail.** Tabs stacked on the right edge of the board, 72px tall, Archivo bold 17px. Each tab steps one
  ramp shade lighter and 10px further in from the board than the one above it (navy, blue, #34588C, #5E7CAA,
  #93A9C9, #C9D5E6; text white on the dark steps, navy on the last two). The active tab is navy and joins the board.
  Above the rail sits the utility corner: language segmented ES/EN in mono, the theme toggle, the avatar.
- **Mobile bottom bar.** A 64px navy bar with five items (Inicio, Horarios, Apuntes, Correlativas, Newsletter):
  22px stroke icon over an 11px semibold label, inactive #93A9C9, active white extra-bold with a 3px white bar on
  top. The avatar opens a menu with Mi perfil, Asistentes de IA, language, theme and Cerrar sesión; signed out, the
  header shows "Ingresar" instead.

### Icons
lucide-react: 24px grid, 2px stroke, `currentColor`, round caps and joins. Import icons from `lucide-react`; icons it
lacks live in `src/components/ui/icons.tsx` drawn in the same geometry (`CorrelativasIcon`, three joined nodes).
Decorative icons get `aria-hidden`; an icon-only button gets an `aria-label`.

### Schedule class block (signature)
A class in a week grid or a day list: a block with a 4px left bar, the subject code in mono bold above the name and
the time. Fills follow the ramp per subject (brand blue with white text, #C9D5E6, #EEF2F8, or white with a ramp
stroke). A clashing block gets a 2px conflict red outline, shares its slot half-width with the other block, and
carries the red "Choque" stamp.

### Subject node (signature)
A subject in a prerequisite chain: 1.5px navy stroke, code in mono. Approved fills navy with white text; available
next takes an unlocked-green stroke; locked uses a dashed muted stroke and muted text.

## Do's and Don'ts

### Do:
- **Do** build from the kit in `src/components/ui` and import icons from `lucide-react`.
- **Do** set codes, times and counts in `font-mono` so they align.
- **Do** mark state on the object (stamp, stroke, fill) in conflict red or unlocked green.
- **Do** separate rows with a 1px #DCE2EB rule and sections with space and a heading.
- **Do** check both themes; the dark sheet is navy, not gray.

### Don't:
- **Don't** use amber (#F5A623), the cream ground (#FAFAF8) or any hue outside the blue ramp.
- **Don't** put a shadow on a card, nest cards, or round their corners.
- **Don't** use eyebrows, uppercase mono labels, or a subtitle that repeats its heading.
- **Don't** build a marketing hero for a signed-in student; the first thing they see is their own data.
- **Don't** use red or green for categories or decoration.

### Pending (owned by the surface tickets)
- Scheduler subject colors (`subject_color_*`), the wiki graph palette (`--kbg-*`), the Correlativas map
  (`--corr-*`) and the admin chart series (`.kbviz`) keep their current hues until their tickets move them onto the
  ramp. Amber selection marks in the graph and the map are already blue.
- The old token names (`accent`, `surface`, `ink-*`, `shadow-card`) stay as aliases until the cleanup ticket.
- Colors that are data, not brand: the organization colors an org picks for itself (amber, emerald, violet and the
  rest, `bg-amber-400` and friends in the newsletter) and the newsletter category palette. The newsletter ticket
  decides whether they move onto the ramp.

## Motion

State changes run 150ms ease-out on color, background, border and transform, never `transition: all` and never on
width, height, top or left. A pressed button scales to 0.98 (not while disabled). Toasts and the first paint of a
page fade in once (`animate-fade-in`); nothing reveals on scroll. Under `prefers-reduced-motion: reduce` the press
scale and the skeleton shimmer stop.

## Decisions and waivers

**Safe choices.** Native buttons and links, the WAI-ARIA tab pattern, 44px targets, 16px input text on phones (iOS
zooms into smaller fields), `overflow-x: clip` on `html`, `body` and `main`, themed text selection, balanced
wrapping on h1–h3, a 2px focus outline offset 2px (navy on white, #C9D5E6 on the dark sheet).

**Deliberate risks.**
- **Colored left bars.** Generic anti-slop lists ban 4px colored left borders on callouts. The approved prototypes
  use them, so they stay, limited to state and time: the error block, alerts, toasts and schedule class blocks.
  Gain: the state reads before the text does. Cost: a bar on a plain card or quote is still banned.
- **Square corners on everything.** Gain: the sheet reads as one printed planner page. Cost: rounded legacy screens
  look out of place until their tickets land.
- **Old token names kept as aliases.** Gain: every screen switched at once with no sweep. Cost: `accent` no longer
  means amber, so a reader of old code can be misled until the cleanup ticket renames it.

**Measured contrast** (WCAG, against the surface behind, translucent fills composited first): every kit pair passes,
the lowest being green on soft green (4.68:1), the input border on white (4.25:1, needs 3:1) and the dark input
border on the navy sheet (3.88:1).
