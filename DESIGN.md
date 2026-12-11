# DM Fitness UI design rules

Status: exploratory system for the static operational wireframe. Brand colors are sampled visually from user-provided DM Fitness material, not an approved brand guide.

## Product and people

- Product: multi-branch gym and fitness-class operations prototype.
- Main users: reception/admin staff, trainers, and owners.
- Optimize for busy front-desk tasks: check-in, member lookup and membership follow-up. Owner analytics are secondary.
- Desktop/tablet is the primary admin surface; trainer schedules must also work on phones.
- All people, memberships, transactions, attendance and figures are demo data. No payment, QR scan, WhatsApp or backend is connected.

## Visual direction

Use sport-premium, not a literal promotional poster: charcoal navigation and warm light work area, with gold reserved for primary actions and selected states. Keep analytics and operational tables calm and readable.

- Brand shell: `#0D1012`; secondary dark surface: `#171A1B`.
- Canvas: `#F4F3EF`; cards: `#FFFFFF`.
- Gold action: `#F4C928` with charcoal text; deeper hover gold: `#D9AE12`.
- Main text: `#202326`; secondary text: `#62676B`; separators: `#E6E4DD`.
- Semantic success, warning, danger and info colors are distinct from the brand accent. Always pair status color with text.
- Do not use bright gold for small text on white. Avoid glow, decorative gradients, emoji/glyph icons as controls, and repeated uniform KPI-card grids.

## Typography and layout

- Use Plus Jakarta Sans when locally available, with a system sans-serif fallback; never depend on a network font for the demo.
- Body text is 16px; smaller supporting labels should remain comfortably readable.
- Use a 4px spacing base: 4, 8, 12, 16, 20, 24, 32, 40px.
- Control radius 8px, card radius 12px, dialog radius 16px.
- Inputs and buttons have at least 44px hit height; table rows at least 52px.
- Establish one clear heading and one primary action per view. Put task actions before secondary charts.
- On narrow screens, convert calendar schedules to an agenda/list and keep primary actions reachable without horizontal page scrolling.

## Interaction and accessibility

- Mark every simulated or unavailable action before and after interaction. Never label sample data as live.
- Give each control an explicit label; use landmark names, `aria-current` for active navigation, table header scopes, and dialog labels.
- Keep keyboard focus visible with a 2px outline and offset; do not remove outlines without an equivalent focus style.
- Color is never the only carrier of status. Preserve reduced-motion preferences.
- Search, empty, no-result, disabled, success and unavailable states use concise, specific feedback.
- A placeholder-looking element must either work or be visibly marked as unavailable/demo-only.

## Evidence and limits

This system and wireframe are a concept. The brand palette is an estimate from supplied screenshots. Automated/source-level checks do not replace browser checks, accessibility testing, or feedback from gym staff and members.

## Reference

See [`design-directions.md`](design-directions.md) for alternatives, token rationale and screen inventory.
