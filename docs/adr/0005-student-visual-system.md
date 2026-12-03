# The student side uses the "Student Planner" visual system

`docs/EDITORIAL_UI_SYSTEM.md` set the look of the whole web app: a warm off-white page, Fraunces headlines, Source
Sans body text, an amber accent, blue-tinted card shadows, a 6px card radius and no icon library. The owner rejected
it as generic for the student side. It reads as a magazine template, while students come to finish a task: build a
schedule, find notes, check prerequisites. It also put the amber `#F5A623` next to the brand blue, and amber is not
a CEITBA color (`apps/web/PRODUCT.md`, "Brand Commitments").

## Decision

For the student side (home, Apuntes, subject wikis and graph, Correlativas, the Combinador de Horarios, the public
newsletter, Beneficios, Perfil and Asistentes de IA) this ADR and `apps/web/DESIGN.md` supersede
`docs/EDITORIAL_UI_SYSTEM.md`. The approved prototypes are in `docs/design/student-redesign/`.

- **Colors: brand blue and white only.** Navy `#0F1F38` for the shell and board, blue `#1A3C6E` as primary, the
  ramp `#34588C`, `#5E7CAA`, `#93A9C9`, `#C9D5E6`, `#EEF2F8`, ink `#0F1F38`, muted `#556173`, rule `#DCE2EB`. Red
  `#B3311A` and green `#1E7A4C` appear only as state (conflict or error, approved or unlocked). Amber and the
  `#FAFAF8` ground are removed. The page is white.
- **Type.** Archivo for UI and text, with its width axis wide and its weight heavy for headings. JetBrains Mono with
  tabular numbers only for subject codes, times and counts. Hierarchy comes from the type scale.
- **Flat surfaces.** No decorative shadows, no nested cards, square corners. A shadow is kept only for what floats
  over the page (menus, popovers, toasts, dialogs). A state is marked on the object itself, for example a red
  "Choque" stamp on a clashing class.
- **One icon set: lucide-react.** Stroke icons on a 24px grid, 2px stroke, `currentColor`, which is the geometry of
  the prototypes. Icons lucide lacks are drawn by hand in the same style in `src/components/ui/icons.tsx` (the
  Correlativas icon, three joined nodes). This reverses the editorial rule "no icon library": hand-drawn inline SVGs
  had drifted in size and stroke, and one library keeps them consistent.
- **Dark theme.** The navy board goes darker (`#07101E`) and the white sheet becomes navy (`#0F1F38`). Links and
  active marks on the dark sheet use `#C9D5E6`.
- **Navigation.** A tab rail on the right edge on desktop and a bottom bar on mobile, described in `DESIGN.md`.

## How it ships

The tokens keep their old Tailwind names (`primary`, `accent`, `surface`, `ink-*`, `night-*`, `shadow-card`,
`rounded-card`) with new values, so every screen picks up the system at once without a sweep over a thousand call
sites. `accent` now resolves to the blue ramp. Each student surface then gets its own ticket that fixes its flow and
layout on the integration branch `feat/student-redesign`, and the last ticket removes the old names and the
editorial doc.

## Consequences

- Staff screens (`/manage` and the newsletter admin) share the tokens and the kit, so they change color, type and
  shape too. Their layout rules (`EDITORIAL_UI_SYSTEM.md` §11) still apply until the redesign reaches them.
- Some feature palettes are not part of this change: scheduler subject colors, the wiki graph node colors, the
  Correlativas map and the admin chart series. Their surface tickets move them onto the ramp.
- The `ui-reviewer` subagent reviews student surfaces against `DESIGN.md` and staff surfaces against the editorial
  doc until the old system is removed.
