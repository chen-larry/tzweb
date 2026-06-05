---
name: design-tokens
description: Use the Think Zone main-site design tokens (colors, fonts, radii, shadows, easing) when writing any UI. These are exposed as Tailwind 4 utilities via @theme in src/styles/global.css. Trigger on every page / component / section authored in this project — never invent hex values; always reach for a token first.
metadata:
  type: design-system
---

# design-tokens — Think Zone

Visual parity with [www.jointhinkzone.com](https://www.jointhinkzone.com) is
non-negotiable for new marketing pages. These tokens were extracted directly
from the live site (Nuxt 2 + Element UI) and re-encoded as Tailwind 4 theme
variables in `src/styles/global.css`.

**Rule of thumb**: if you find yourself typing `#` followed by hex digits in
JSX/Astro markup, stop and look for a token instead.

---

## How tokens are surfaced

Tailwind 4's `@theme` block in `src/styles/global.css` auto-generates utility
classes. So:

| Token (CSS var)            | Tailwind utility examples              |
| -------------------------- | -------------------------------------- |
| `--color-brand`            | `bg-brand` `text-brand` `border-brand` |
| `--color-fg-muted`         | `text-fg-muted`                        |
| `--radius-pill`            | `rounded-pill`                         |
| `--font-display`           | `font-display`                         |
| `--shadow-card`            | `shadow-card`                          |

If a utility you expect does not exist, the token is missing — add it to
`@theme` rather than reaching for arbitrary values.

---

## Color palette

### Brand (use sparingly — high impact)

> **Project override**: this site's brand color was changed from the main-site purple
> (`#9173ff`) to red (`#E02628`). All brand utilities point at the red ramp.

| Utility            | Hex       | When to use                                       |
| ------------------ | --------- | ------------------------------------------------- |
| `bg-brand`         | `#E02628` | Primary CTA backgrounds, key headlines, active nav |
| `bg-brand-soft`    | `#fca5a5` | Hover states, secondary brand surfaces             |
| `bg-brand-pale`    | `#fee2e2` | Tinted card backgrounds, badge fills               |

### Semantic

| Utility                | Hex       | Meaning                       |
| ---------------------- | --------- | ----------------------------- |
| `bg-cta`               | `#ef2e2e` | Conversion red ("Schedule…")  |
| `bg-accent`            | `#ff9f0a` | Inline links, secondary CTA   |
| `bg-accent-hover`      | `#e58e08` | Accent hover state            |
| `bg-success`           | `#59b76d` | Positive states, badges       |
| `bg-warn` / `bg-warn-soft` | `#ffc75a` / `#fcdc8c` | Warning, highlight cards |
| `bg-error`             | `#e6173e` | Form errors, destructive      |
| `bg-info` / `bg-info-soft` | `#43a6dd` / `#b1e3ff` | Informational chips     |

### Foreground (text)

| Utility            | Hex       | Use                                |
| ------------------ | --------- | ---------------------------------- |
| `text-fg`          | `#222222` | Primary headings, important body   |
| `text-fg-muted`    | `#7a7a7a` | Secondary copy, captions           |
| `text-fg-subtle`   | `#44454c` | Card body, longer paragraphs       |
| `text-fg-disabled` | `#999999` | Placeholder, disabled              |

### Surface

| Utility                  | Hex       | Use                          |
| ------------------------ | --------- | ---------------------------- |
| `bg-bg`                  | `#ffffff` | Page background              |
| `bg-bg-pale`             | `#fafafa` | Subtle alt background        |
| `bg-bg-soft`             | `#f3f3f3` | Card neutral fill            |
| `border-border`          | `#ececec` | Default 1px borders          |
| `border-border-strong`   | `#dadada` | Emphasized dividers          |

---

## Typography

> **Project override**: this site uses **Roboto Flex globally** (headings + body).
> Roboto Flex is a variable font covering weights 100–1000 in a single file, so any
> Tailwind weight utility (`font-medium`, `font-bold`, `font-black`) maps to the
> right glyph without extra downloads.

| Utility            | Stack                                                 |
| ------------------ | ----------------------------------------------------- |
| `font-display` (default on `<body>`) | `"Roboto Flex", "Roboto", -apple-system, BlinkMacSystemFont, sans-serif` |
| `font-body`        | `"Roboto Flex", "Roboto", -apple-system, BlinkMacSystemFont, sans-serif` |

Both tokens point at the same stack now — `font-display` vs `font-body` is kept
as a semantic distinction in case the design ever splits headings out again.

Use Tailwind's size scale (`text-base`, `text-lg`, `text-2xl`, ...).
The main site's H1 hero is `~48–60px` desktop / `~36px` mobile —
i.e. `text-5xl md:text-6xl` is a faithful match.

---

## Radius

| Utility          | Value | Use                              |
| ---------------- | ----- | -------------------------------- |
| `rounded-sm`     | 8px   | Image corners, small chips       |
| `rounded-md`     | 16px  | Cards, image hero blocks         |
| `rounded-btn`    | 22px  | Standard buttons                 |
| `rounded-pill`   | 70px  | Primary CTAs (the iconic pill)   |

The main site **strongly prefers pill buttons for primary CTAs**. Match this.

---

## Shadow

| Utility               | Value                                        |
| --------------------- | -------------------------------------------- |
| `shadow-card`         | `0 0 16px 0 hsla(180, 4%, 69%, 0.24)` — soft, all-around glow |
| `shadow-card-hover`   | same blur, opacity 0.4 — for hover state      |

Avoid hard offset shadows. Main site uses ambient, low-contrast shadows only.

---

## Easing

`var(--ease-brand)` = `cubic-bezier(0.645, 0.045, 0.355, 1)` — a slightly more
aggressive ease-in-out than the default. Use for hovers and reveal transitions
to feel consistent with the main site:

```html
<a class="transition duration-300 ease-[var(--ease-brand)] ...">
```

---

## Container

The main site uses `1240px` desktop content width with `min-width: 1240px` on
the PC platform class. For new pages, prefer:

```html
<div class="mx-auto max-w-[1240px] px-6">
```

`max-w-[1240px]` keeps you token-aligned without locking you out of mobile.

---

## Decision rules

### Adding a new token
Add a token (rather than an arbitrary value) when the value:

- Will appear on more than one page or component, **or**
- Has a semantic meaning ("warning bg") that future code should be able to ask for by name

### Picking between tokens
- For **CTAs** → `bg-brand` for primary marketing actions, `bg-cta` for the
  iconic red "Schedule an Evaluation" treatment seen on the main site.
- For **body text** → `text-fg` (headings) and `text-fg-subtle` (paragraphs).
  Reserve `text-fg-muted` for captions and helper text.
- For **cards** → background `bg-bg` or tinted (`bg-brand-pale`,
  `bg-bg-soft`), border `border-border`, shadow `shadow-card`,
  radius `rounded-md`.

### When in doubt
Open the live site, screenshot the closest analogue section, and match the
token whose value is nearest. Never freehand a hex.
