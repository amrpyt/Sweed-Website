# SWEED Visual System v2

This file is the project-level visual contract. The website is Arabic-first, RTL, brand-led, and responsive by default.

## Product Read

SWEED is a marketing and consulting agency website for Egyptian and Arab business owners. The interface must communicate trust, direction, clarity, and execution without looking like a generic SaaS template.

## Foundation

- React and Next.js remain the implementation layer.
- Existing accessible UI primitives remain in place.
- SWEED semantic tokens in `apps/web/src/styles/tokens.css` are the source of truth.
- IBM Carbon's open 2x Grid is the spatial backbone; SWEED keeps its own brand, components, typography, and interaction language.
- Do not add Carbon components or another full visual theme merely to obtain spacing.
- Other systems may be used as references, not as competing runtime themes.

## Brand

T14-5 §7. Every pairing below was measured in a browser, not guessed, and the
ratio is the WCAG AA contrast against the surface named.

| Role | Colour | Where it may be used |
|---|---|---|
| Brand pink | `#ed2062` | Shapes and areas only — **never** text, and never behind white text (white on it is only 4.21) |
| Action pink | `#e2185b` | An area that carries white text (4.65 both ways) |
| Pink text | `#c9164f` | Text on white 5.66, near-white 5.37, panel 5.37 |
| Pink text, tinted surfaces | `#a81040` | Text on lilac 5.20 and peach 5.73, where `#c9164f` drops to 3.94 and 4.34 |
| Primary ink | `#261b3e` | Dark sections, dark pills; white on it is ~14 |
| Pink on dark | `#ff6fa3` | 6.15 on `#261b3e` |
| Muted on dark | `#b6b1c4` | 7.70 on `#261b3e` |
| Muted text | `#6d6e70` | Only on white and near-white (4.81) |
| Muted on tints | `#5a5b5d` | lilac 4.74, peach 5.22, cream 6.13, panel 6.14 |
| Block lilac | `#ddd3ef` | Hero and section blocks |
| Block peach | `#ffd9d3` | Hero and section blocks |
| Block cream | `#fff0ec` | Hero and section blocks |
| Surface | `#f7f8fb` | Page background |
| Panel | `#ffffff` | Cards |

A block colour passed as `blockSurface` is written to **both** `--l1-surface`
and `--tone-surface`, because `[data-sweed-tone]` and `.l1Block` carry equal
specificity and the tone rule loads later.
- Typography: the existing SWEED Arabic family with Cairo fallback.
- Visual voice: direct, structured, confident, high-contrast, and distinctly SWEED.

## Typography Roles

Use semantic roles rather than arbitrary sizes:

- `--type-display-size`: homepage hero only.
- `--type-page-title-size`: standalone page titles.
- `--type-section-title-size`: major section headings.
- `--type-card-title-size`: cards and local content groups.
- `--type-lead-size`: section introductions and important supporting copy.
- `--type-body-size`: normal reading text.
- `--type-small-size`: metadata and secondary UI.
- `--type-label-size`: compact labels and intentional kickers.

Allowed weights:

- `--font-weight-regular`: body and long reading.
- `--font-weight-body`: normal UI/body emphasis.
- `--font-weight-medium`: hero or restrained heading emphasis.
- `--font-weight-strong`: labels, controls, and strong text.
- `--font-weight-display`: page and section headings.

Do not add fractional local weights such as `520`, `680`, `820`, or `850`.

## Spacing and Rhythm

The raw spatial scale is IBM Carbon's 2x Grid:

`2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160px`

Raw scale tokens are `--cds-spacing-01` through `--cds-spacing-13`. Components should consume semantic roles instead of raw values:

- `--stack-2xs` through `--stack-2xl`: vertical relationships.
- `--inline-xs` through `--inline-lg`: horizontal relationships.
- `--card-padding` and `--panel-padding`: component-owned internal space.
- `--content-gap-tight/default/loose`: content grouping.
- `--section-space-compact/default/feature`: page rhythm.
- `--section-header-gap` and `--section-description-gap`: heading relationships.
- `--section-content-gap`: header-to-main-content separation.
- `--control-*` and `--tooltip-*`: controls and floating UI.

Parent layouts own gaps between components. Components own only their internal padding. Sections must not all use the same vertical padding; compact, default, and feature spacing create rhythm without arbitrary values.

Section rhythm is mobile-first and snaps to the 8px grid rather than producing arbitrary fluid values. `--section-space-compact/default/feature` represent each section's **edge contribution**, so the visible content-to-content gap is the sum of the two adjacent section edges.

| Viewport | Compact edge | Default edge | Feature edge |
| --- | ---: | ---: | ---: |
| Mobile (<768px) | 48px | 64px | 80px |
| Tablet (>=768px) | 64px | 80px | 96px |
| Desktop (>=1200px) | 80px | 96px | 128px |

Typical adjacent gaps therefore land around `112–144px` on mobile, `144–176px` on tablet, and `176–224px` on desktop for the normal compact/default/feature combinations used by SWEED. This is the public-site breathing-room baseline: major marketing sections should read as distinct moments rather than one dense continuous block.

Use `compact` only for short transitional bands, `default` for normal content sections, and `feature` for major narrative/CTA moments. A section that is `default` or `feature` must not be downgraded to `compact` only because the viewport is narrow; responsive spacing is already encoded in the tokens. The eyebrow/title/description stack uses 24px semantic spacing, with 16px for closely related description relationships. Major section headers must hand off to their primary content with `--section-content-gap`, now `48–96px` (`clamp(48px, 6vw, 96px)`). Repeated marketing cards/rows should normally use `24–32px` group gaps instead of UI-dense 8–16px spacing; smaller gaps remain appropriate only inside one tightly related card/content cluster. Do not add extra inter-section margins on top of these tiers.

## Containers and Responsive Layout

- Mobile-first is mandatory: base CSS targets 320–390px layouts; larger layouts are progressive enhancements.
- New responsive rules use `@media (min-width: ...)` or container queries. Do not add new `max-width` breakpoints.
- Page gutters use `--page-gutter`.
- Reading copy should stay within `--measure-body`.
- Lead copy should stay within `--measure-lead`.
- Major headings should stay within `--measure-heading` where composition allows.
- Use container queries for reusable components whose layout depends on available component width.
- Use viewport breakpoints for page-level structural changes.
- Components must remain in normal document flow; badges, labels, and metadata must not be positioned over headings.
- Minimum interactive target: `44px × 44px`.
- No horizontal overflow at 320px and above.

## Shapes and Controls

- Standard controls: `--shape-control`.
- Standard cards: `--shape-card`.
- Feature cards: `--shape-feature`.
- Large panels and dialogs: `--shape-panel`.
- Pills are reserved for tags, status indicators, and intentionally pill-shaped controls.
- Do not use 24–32px radius on ordinary cards.

Buttons use shared control heights and inline padding tokens. Do not create one-off button sizing inside individual sections unless the interaction genuinely requires it.

### Canonical Action Buttons

All public CTA-style actions use the shared SWEED action-button system (`Button`, `ButtonLink`, or the underlying `BrandActionButton` mechanism). Page and feature CSS may control placement and available width, but must not repaint the action surface, border, fill, shadow, focus treatment, or interaction states.

- **Primary:** deep SWEED purple `#261b3e`, white label/icon, with the inset SWEED action-pink fill expanding across the control on hover or keyboard focus.
- **Secondary:** white surface, deep-purple label and border language, with the deep-purple inset fill interaction.
- **Light:** white surface and deep-purple label with the pink fill interaction when a lighter contextual action is needed.
- Standard/compact actions use the shared 48px control height; hero actions use 64px. All use `--shape-control` (16px).
- Arabic labels keep the shared 3px optical correction while the icon remains geometrically centered.
- Hover/focus lifts by 2px, active returns to `scale(0.99)`, keyboard focus uses the 3px SWEED pink outline, and disabled state keeps the shared reduced-opacity treatment.
- `prefers-reduced-motion: reduce` removes action transitions and transform motion without changing visibility or hierarchy.
- Pills remain reserved for tags, status, filters, tabs, selectors, and other purpose-specific compact controls. Those controls do **not** become marketing CTAs merely because they are clickable.

The semantic `--action-*` tokens in `apps/web/src/styles/tokens.css` are the source of truth for the canonical action palette, borders, fill colors, focus outline, and shadows.

## Component Rules

- Use shared `Section` and `SectionHeader` for standard marketing compositions.
- Keep custom section composition when the narrative requires it, but consume the same semantic typography, spacing, shape, and control tokens.
- Use Flexbox for one-dimensional groups and Grid for coordinated two-dimensional layouts.
- Use `gap` for sibling spacing; avoid margin chains.
- Cards are for distinct actionable content, not the default grouping mechanism.

## Accessibility

- Body text must meet WCAG AA contrast.
- Body text stays at `1rem` or larger.
- Every interaction must have visible keyboard focus.
- Reduced-motion mode must expose complete content.
- Heading hierarchy must follow document structure: one page `h1`, major sections `h2`, internal groups `h3`.
- Text must remain usable at 200% zoom.

## Enforcement

New page and component CSS must not introduce:

- arbitrary `font-size` values when a semantic role fits;
- fractional font weights outside the approved roles;
- new card radius values;
- new section-level vertical padding scales;
- page containers with hard-coded mobile gutters;
- interactive targets smaller than 44px.

Fine-grained values are allowed for illustrations, motion geometry, and optical corrections when they do not define reusable UI structure. Any margin, padding, or gap exception requires an inline `spacing-exception:` comment explaining the reason.

`bun run design:spacing` enforces the Carbon scale across public CSS. It intentionally excludes the isolated `midu-clone` experiment and the private offer-funnel admin settings surface.

## Verification

Every visual-system change must pass:

1. `bun run design:spacing`
2. `bun run design:mobile-first`
3. `bun run check`
4. `bun run build`
5. Desktop review at 1440×900
6. Tablet review at 1024×768
7. Mobile review at 390×844 and 320×568
8. Overflow, clipping, focus, console, and reduced-motion checks
9. Visual comparison for affected sections


## Section Layouts, L1–L20

T14-5 §7. All twenty live in `apps/web/src/components/sections/layouts.tsx`
with their styles beside them, and all twenty are rendered in `/design-system`.

| Code | Layout | Code | Layout |
|---|---|---|---|
| L1 | Colour-block split hero | L11 | Scroll-snap carousel |
| L2 | Compact page header | L12 | Filterable gallery |
| L3 | Bento grid | L13 | Side drawer |
| L4 | Equal card grid | L14 | Team cards |
| L5 | Numbered timeline | L15 | Statement block |
| L6 | Pricing cards | L16 | Checklist split |
| L7 | Comparison table | L17 | Sticky bottom bar |
| L8 | Accordion FAQ | L18 | Featured post grid |
| L9 | Split form | L19 | One-question stepper |
| L10 | Logo strip | L20 | Split section |

## Motion, M1–M15

In `apps/web/src/components/motion/`. GSAP is the only animation library;
lenis and the older effects are gone. Every one of them is switched off by
`prefers-reduced-motion: reduce`, and nothing is hidden until its animation
runs — the page is complete without JavaScript.

| Code | Motion | Code | Motion |
|---|---|---|---|
| M1 | Staggered fade up | M9 | Slide-in drawer |
| M2 | Geometric assemble | M10 | Tint hover with arrow nudge |
| M3 | Subtle parallax | M11 | Press scale |
| M4 | SVG line draw | M12 | Success check draw |
| M5 | Marker highlight sweep | M13 | Soft error shake |
| M6 | Smooth accordion | M14 | Sliding tab pill |
| M7 | FLIP filter | M15 | Slide-up bar |
| M8 | Marquee, pauses on hover | | |

Durations and easings are tokens, not literals:
`--motion-instant` 100ms, `--motion-fast` 160ms, `--motion-base` 240ms,
`--motion-layout` 420ms, `--motion-slow` 620ms, with `--ease-out-quint` and
`--ease-out-expo`.

## Section Tones

`[data-sweed-tone]` sets `--tone-surface`, `--tone-text`, `--tone-muted`,
`--tone-accent` and `--tone-line`; everything inside inherits them. The seven
tones are `light`, `panel`, `lilac`, `peach`, `cream`, `dark`, `pink`.
