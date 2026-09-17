# Shared Lives Group — Design system

The visual language for the Shared Lives Group website. This document is the
reference for every visual decision; the tokens it describes live in
`src/app/globals.css` and the primitives in `src/components/`.

---

## Principles

The work is human, community-rooted, confidential and peer-led. The design
should feel the same: built by people for people, not templated.

- **Human** — warm paper neutrals, natural language, no stock-perfect gloss.
- **Community-rooted** — textures that evoke real places, real people, real work.
- **Professional** — precise alignment, consistent rhythm, restrained colour.
- **Calm** — hairline borders and whitespace beat boxes and shadows.
- **Confident** — content is the loudest thing on the page; UI stays quiet.
- **Contemporary** — modern type, generous scale, subtle motion.
- **Accessible** — every decision passes AA contrast, respects reduced motion,
  and works without JavaScript.

**Avoid:** AI/soup aesthetics, SaaS dashboards, gradient soup, glassmorphism,
over-rounded corners, or visual clutter. If a decoration can be removed, remove it.

## Logo

The supplied logo is a monogram: **SL** glyphs in ink (`#171717`) on paper
(`#faf9f6`). It is monochrome.

Consequence for the palette:

- The **neutrals** (paper, surface, ink) carry the identity — the site reads
  as `ink on paper` first.
- The **trans-flag colours** are accents, not themes. The site must never read
  as "blue and pink". Use them for actions/wayfinding and tiny moments only.

## Colour

Defined as Tailwind v4 `@theme` tokens so every `bg-*`, `text-*`, `border-*`
utility is generated. All values are hex (opacity modifiers work via
`color-mix`).

### Semantic tokens (preferred)

| Token              | CSS var                 | Hex       | Usage                                         |
| ------------------ | ----------------------- | --------- | --------------------------------------------- |
| Background         | `--color-background`    | `#faf9f6` | Page canvas· `bg-background`                  |
| Surface            | `--color-surface`       | `#ffffff` | Cards, forms, controls — `bg-surface`         |
| Muted surface      | `--color-surface-muted` | `#f0efec` | Alternating section bands — `bg-surface-muted`|
| Foreground         | `--color-foreground`    | `#171717` | Primary text — `text-foreground`              |
| Fg soft            | `--color-foreground-soft`| `#34342f`| Secondary headings/emphasis — `text-foreground-soft` |
| Fg muted           | `--color-foreground-muted`|`#6d6c66` | Captions, meta, tertiary text — `text-foreground-muted` |
| Border             | `--color-border`        | `#ddddd8` | Hairlines — `border-border`                  |
| Accent             | `--color-accent`        | `#0a6e9b` | Links, actions, active states — `text-accent` |
| Accent hover       | `--color-accent-hover`  | `#075b80` | Hover for accent elements                     |
| Accent soft        | `--color-accent-soft`   | `#e5f0f5` | Tinted fills for selected/active backgrounds  |
| Focus              | `--color-focus`         | `#0a6e9b` | Global focus outline                          |
| Success            | `--color-success`       | `#35794e` | Form success feedback                         |
| Danger             | `--color-danger`        | `#a63d64` | Form errors, destructive text                 |

### Brand tokens (trans-flag, used sparingly)

| Token                      | Hex       | Usage                                          |
| -------------------------- | --------- | ---------------------------------------------- |
| `--color-brand-blue`       | `#55cdfc` | Selection fill, tiny accent dots, dark-band kickers |
| `--color-brand-pink`       | `#f7a8b8` | Placeholder image washes (blended at low alpha)|
| `--color-brand-blue-deep`  | `#0a6e9b` | Identical to accent (accessible step of the hue) |
| `--color-brand-pink-deep`  | `#a63d64` | Identical to danger                            |

> Legacy aliases (`paper`, `muted`, `ink`, `ink-muted`, `ink-soft`, `line`,
> `trans-*`) still exist and emit utilities (`bg-paper`, `text-ink`, …).
> New work must use the semantic names; the aliases are being absorbed.

### Rules

- Background/surface/foreground are the workhorses — ~95% of any screen.
- Accent is for *actions and wayfinding only* (links, focus, one key button).
- Flag pink is decorative only; never text on white is hard — tinted washes.
- Every text colour above passes WCAG AA (≥ 4.5:1) on its intended surface;
  verified values are noted in the palette comments.

## Typography

Two families only, self-hosted via `next/font`:

- **Geist** — body + display (humanist-modern, excellent at small sizes).
- **Geist Mono** — eyebrows, captions, numerals, meta.

Everything is available as a `@utility` class and responsive via `clamp()`.

| Utility           | Size / behaviour                          | Use for                          |
| ----------------- | ----------------------------------------- | -------------------------------- |
| `text-display`    | `clamp(3rem, 8vw, 6.75rem)` · `0.95` · tight | Landing hero                   |
| `text-h1`         | `clamp(2.6rem, 6vw, 5.5rem)` · `0.98`     | Page titles                      |
| `text-h2`         | `clamp(2rem, 4vw, 3.6rem)` · `1.04`       | Section headings                 |
| `text-h3`         | `clamp(1.4rem, 2.6vw, 2.1rem)` · `1.1`    | Sub-sections / card titles       |
| `text-h4`         | `1.3rem` · `1.3`                          | Card/sidebar headings            |
| `text-body-lg`    | `1.12rem` · `1.7`                         | Lead paragraphs                  |
| `text-body`       | `1.05rem` · `1.7`                         | Default text (also the body base)|
| `text-body-sm`    | `0.95rem` · `1.6`                         | Dense/long-form text             |
| `text-caption`    | `0.82rem` · `1.5`                         | Captions, notes, meta            |
| `text-eyebrow`    | mono `0.72rem` uppercase, `0.2em` tracking | Kickers above headings         |

- Headings use negative `letter-spacing` (already in the utilities).
- Body text measures 60–70ch max; use the reading container.
- Never uppercase headings beyond `text-eyebrow`.

## Spacing

Base unit is the Tailwind default (`0.25rem`). Use the scale, don't invent:

- **Gutters** — `clamp(1.25rem, 4vw, 2.5rem)` via containers.
- **Section rhythm** — `section-pad`: `clamp(4.5rem, 9vw, 8.5rem)`; band
  sections stack with `.section-pad pb-0` where needed.
- **Intra-section** — 4 (`1rem`), 6 (`1.5rem`), 8 (`2rem`), 10/12 for large
  gaps; 2/3 between related inline elements.
- **List/stack** — `space-y-3`/`gap-3` default; `space-y-5` for prose.

## Containers

| Utility               | Max width | Purpose                              |
| --------------------- | --------- | ------------------------------------ |
| `container-page`      | 76rem     | Default page frame                   |
| `container-reading`   | 42rem     | Narrative text column                |
| `container-editorial` | 84rem     | Wide editorial bands / galleries     |
| *none*                | full      | Full-bleed images and bands          |

All centred with `margin-inline:auto` and the shared gutter clamp.

## Buttons

Location: `src/components/Button.tsx` — exports `Button` and `ButtonLink`
(same API). Four variants:

| Variant     | Appearance                                  | Use for                       |
| ----------- | ------------------------------------------- | ----------------------------- |
| `primary`   | Filled ink on paper, arrow                   | The one key action per view   |
| `secondary` | Hairline border, surface fill, arrow         | Co-equal actions              |
| `text`      | Underlined ink, accent underline             | Quiet in-context link-actions |
| `icon`      | Hairline square, centered icon               | Icon-only controls            |

States (all built in):

| State      | Behaviour                                              |
| ---------- | ------------------------------------------------------ |
| default    | Base styles                                            |
| hover      | `-translate-y-px` (fill/hover bg change for secondary) |
| active     | `scale-[0.99]` + `translate-y-px` pressed down          |
| focus      | Global `:focus-visible` ring (accent, offset)          |
| disabled   | `opacity-55` + `cursor-not-allowed` (Button)            |
| loading    | Spinner (`animate-spin`) replaces the arrow, `aria-busy`|

Examples:

```tsx
<ButtonLink href="/what-we-do">Our Work</ButtonLink>
<ButtonLink href="/about" variant="secondary">Our story</ButtonLink>
<ButtonLink href="/team" variant="text">Meet the team</ButtonLink>
<Button variant="icon" aria-label="Copy link" onClick={copy}>…</Button>
<Button loading={submitting}>Send Message</Button>{/* spinner */}
```

Icon buttons without an `<svg aria-label>` need an explicit `aria-label` or
`aria-labelledby`.

## Links

- **Inline text links** — accent underline (`decoration-accent`), animate to
  `accent-hover`, `underline-offset-8`. Use the `text` button variant or a
  plain `<a>` with those classes.
- **Row/card links** — full target row clickable; arrow indicator slides
  `2px` on hover via `.group`.
- **Nav** — muted → foreground on hover; active route = foreground + hairline
  underline.
- Focus ring is global; don't remove it.

## Form elements

Location: `src/components/Field.tsx` — `TextField`, `SelectField`,
`TextareaField`. Consistent 48px-tall controls, `rounded-md`, hairline border,
surface fill.

Every control supports the same trio:

| Prop      | Shows                                                     |
| --------- | --------------------------------------------------------- |
| `hint`    | Muted help text under the field (`aria-describedby`)      |
| `error`   | Danger border + danger message (`role`-free, tied via AT) |
| `success` | Success border + success message                          |

- Required fields: accent `*` via `required`, `aria-required`.
- Invalid fields get `aria-invalid`; errors/hints/success link via
  `aria-describedby`.
- The select hides the native arrow (`appearance-none`) and renders its own
  chevron; it must not be styled as a plain input.
- Disabled controls: `opacity-60`, `cursor-not-allowed`.
- Focus: accent border + `ring-2 ring-accent/30`.

## Images

Location: `src/components/Visual.tsx`. One component for both photography and
approved placeholders, so swapping a photo in later never changes layout.

- **Aspect ratios** (a system, not freeform): `4/5` portrait (columns),
  `16/9` (heroes/wide), `16/7` (panorama), `4/3` (contact/side), `1/1` (grid).
- **Responsive recomposition** — pass `aspectClass` (e.g.
  `aspect-[3/2] lg:aspect-[4/5]`) to let a visual change ratio between
  breakpoints; the fixed `aspect` prop is ignored when it is set. The homepage
  hero uses a wide mobile band that becomes a portrait desktop column.
- **Treatment** — hairline border, `object-cover`; optional `rounded` prop for
  occasional soft corners (default sharp). `objectPosition` sets the crop focus
  (e.g. `center 35%`) so the subject survives a change of ratio.
- **Placeholders** — controlled flag-tinted washes with an inner hairline
  frame, corner marks, and a `Photo — …` slot tag. Clearly not-real, designed.
- **Future photography** — local static imports, AVIF/WebP, `placeholder="blur"`,
  `sizes`, lazy below the fold (next/image does most of this automatically).

## Motion

Very small on purpose. Two behaviours, two easing tokens.

| Token / utility              | Value                                        | Used by          |
| ---------------------------- | -------------------------------------------- | ---------------- |
| `--ease-soft`                | `cubic-bezier(0.2, 0.7, 0.3, 1)`             | reveal, links    |
| `--ease-snappy`              | `cubic-bezier(0.33, 1, 0.68, 1)`             | reserved         |
| `transition-soft`            | fits all colour/transform work, `200ms`      | buttons, inputs  |
| Scroll reveal (`.js .reveal`)| fade + rise 550ms, per-block `Reveal`        | sections         |
| `.link-fade`                 | colour 250ms                                 | nav, links       |

Rules:

- Nothing decorative spins, bounces or auto-plays.
- Reveal is progressive enhancement: content is visible by default; only with
  JS confirmed (`html.js`) is it hidden then revealed. A failed or disabled
  script never hides the page.
- Reduced motion (`prefers-reduced-motion`) kills transition/animation
  durations and forces `.reveal` visible.
- `will-change` is avoided on idle elements.

## Accessibility baseline

- Global `:focus-visible` accent outline (never removed).
- Skip link moves focus to `#main`.
- Colour contrast AA on all text (see Colour).
- Reveal, focus, motion all safe without JS and with reduced motion.
- Icon-only controls require accessible names.
- Images via `next/image` with meaningful `alt`; decorative elements
  `aria-hidden`.

## Component inventory

| Component        | Location                       | Role                              |
| ---------------- | ------------------------------ | --------------------------------- |
| `Container`      | `components/Container.tsx`     | Fixed `container-page` wrapper    |
| `Section`        | `components/Section.tsx`       | `<section>` + `section-pad`, aria  |
| `SectionLabel`   | `components/SectionLabel.tsx`  | Eyebrow + accent dot               |
| `Button/ButtonLink` | `components/Button.tsx`     | All button variants/states         |
| `Field` trio     | `components/Field.tsx`         | Input/select/textarea + feedback   |
| `Visual`         | `components/Visual.tsx`        | Photography/placeholder figure     |
| `Reveal`         | `components/Reveal.tsx`        | Scroll reveal (shared observer)    |
| `Placeholder`    | `components/Placeholder.tsx`   | Marked `[TOKEN]` for unconfirmed data |
| `PageHero`       | `components/PageHero.tsx`      | Interior room header               |
| `Header`/`Footer`| `components/Header|Footer.tsx` | Site chrome, mobile drawer         |
| `SkipLink`       | `components/SkipLink.tsx`      | Skip-to-content                    |