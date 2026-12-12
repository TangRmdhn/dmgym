# DM Fitness UI design rules

Status: working system for the static operational wireframe. Tokens live in [`assets/tokens.css`](assets/tokens.css). Brand colors are sampled visually from user-provided DM Fitness material, not an approved brand guide.

## Product and people

- Product: multi-branch gym and fitness-class operations prototype.
- Main users: reception/admin staff, trainers, and owners.
- Optimize for busy front-desk tasks: check-in, member lookup and membership follow-up. Owner analytics are secondary.
- Desktop/tablet is the primary admin surface; trainer schedules must also work on phones.
- All people, memberships, transactions, attendance and figures are demo data. No payment, QR scan, WhatsApp or backend is connected.

## Visual direction: Ink & Steel

A working console, not a promotional poster. Cool neutral canvas, ink shell, thin rules instead of floating cards, and one accent.

- Structure is carried by 1px borders and surface changes, not by drop shadows. Shadows are reserved for overlays (dialog, toast).
- Primary actions are solid ink (`#12181C`) with white text. Gold is never used as small text on white; it marks active navigation, brand marks, and keylines only.
- No hover lift, no backdrop blur, no decorative gradients. State changes are background, border and color only.
- Active navigation is a full-bleed ruled row: raised ink, 1px top and bottom keylines, white label, gold icon. No left accent rail.
- No emoji and no text-glyph icons. React renders icons from stroked SVG paths in `src/icons.jsx`; keep them synchronized with `assets/icons.svg`. No em or en dashes in UI copy.

### Palette

| Role           | Token             | Value     |
| -------------- | ----------------- | --------- |
| Shell          | `--brand-950`     | `#0F1417` |
| Shell raised   | `--brand-900`     | `#171E22` |
| Shell border   | `--brand-border`  | `#2A3338` |
| Gold accent    | `--gold-500`      | `#D9A316` |
| Gold on light  | `--gold-text`     | `#7A5B00` |
| Canvas         | `--canvas`        | `#F3F4F5` |
| Surface        | `--surface`       | `#FFFFFF` |
| Muted surface  | `--surface-muted` | `#F7F8F9` |
| Primary action | `--action`        | `#12181C` |
| Text primary   | `--text-950`      | `#12181C` |
| Text secondary | `--text-700`      | `#3F464C` |
| Text muted     | `--text-600`      | `#5C646B` |
| Line           | `--line`          | `#E1E4E7` |
| Line strong    | `--line-strong`   | `#C8CFD4` |

Semantic states: success `#1C6142` on `#E9F2EC`, warning `#7A4E10` on `#FBF1E1`, danger `#93312C` on `#FAEAE8`, info `#2A5478` on `#EAF1F7`. Always pair status color with text.

## Typography and layout

- Plus Jakarta Sans when locally available, with a system sans-serif fallback; never depend on a network font for the demo.
- Body 14px. Scale: 11px labels, 12px helper, 13px control/table, 14px body, 15px panel title, 20-28px page and metric figures.
- Numeric columns, KPI values and dates use `font-variant-numeric: tabular-nums`.
- Uppercase micro-labels are limited to 11px with `0.06em` tracking; never use them for body copy.
- 4px spacing base: 4, 8, 12, 16, 20, 24, 32, 40, 48px. Panel padding 14-16px, section gap 16px.
- Radius: 4px chips, 6px controls, 8px cards, 12px dialog. No pill-shaped controls.
- Controls are 40px high, table rows 48px, topbar 56px, sidebar 236px, content max 1440px.
- Hit targets stay at least 36px for compact icon actions and 40px for primary controls.
- Establish one clear heading and one primary action per view. Put task actions before secondary charts.
- On narrow screens, convert calendar schedules to an agenda/list and keep primary actions reachable without horizontal page scrolling.
- Breakpoints: drawer below 1024px, compact tablet from 1024 to 1199px (2x2 metrics, stacked dashboard grids), full shell at 1200px and up. The sidebar can collapse manually to a 72px icon rail at 1200px and up.
- Dashboard KPIs share one ruled metrics band with hairline dividers. Icons are inline and muted, never tinted chips, and the expiring-membership cell carries a direct action link.
- On coarse pointers, navigation rows and compact controls grow to 44px.

## Interaction and accessibility

- Keep one quiet sample-data notice on the dashboard. Give unavailable actions clear feedback when selected; never label sample data as live.
- Give each control an explicit label; use landmark names, `aria-current` for active navigation, table header scopes, and dialog labels.
- Keep keyboard focus visible with a 2px outline and offset; focus inside the ink shell uses a gold outline.
- Color is never the only carrier of status. Preserve reduced-motion preferences.
- Search, empty, no-result, disabled, success and unavailable states use concise, specific feedback.
- A placeholder-looking element must either work or clearly explain unavailable action when selected.

## Evidence and limits

This system and wireframe are a concept. The brand palette is an estimate from supplied screenshots. Automated/source-level checks do not replace browser checks, accessibility testing, or feedback from gym staff and members.

## Reference

See [`design-directions.md`](design-directions.md) for alternatives and decision history. Component samples live in [`assets/asset-preview.html`](assets/asset-preview.html).
