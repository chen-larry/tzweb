---
name: marketing-sections
description: A shelf of marketing-page section patterns (hero, feature grid, stats, testimonial, pricing, FAQ, CTA, footer) modeled after the Think Zone main site. Use when composing any new landing or campaign page — pick sections from the shelf, then customize copy / imagery, instead of writing each section from scratch. Always combine with [[design-tokens]].
metadata:
  type: component-library
---

# marketing-sections — Think Zone

A landing page is mostly a stack of well-known section types. This skill
documents the **shelf** for this project, with structure recipes that already
honor [[design-tokens]].

When asked to build a new page, the workflow is:

1. Decide the **section sequence** (roughly: hero → trust → features → social → pricing → FAQ → CTA → footer).
2. For each chosen section, copy the recipe from this file.
3. Customize copy, imagery, and minor structural choices — but keep the
   token usage and rhythm consistent.

---

## Section shelf

### 1. Hero

**Purpose**: top-of-page promise + primary CTA.
**Main-site reference**: full-bleed banner with carousel, large `<h1>`, single pill CTA.

```astro
<section class="relative bg-bg overflow-hidden">
  <div class="mx-auto max-w-[1240px] px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
    <div>
      <span class="inline-block px-3 py-1 rounded-pill bg-brand-pale text-brand text-xs font-bold uppercase tracking-wider">
        Grades K-8
      </span>
      <h1 class="mt-5 text-4xl md:text-6xl font-bold leading-[1.1] text-fg">
        In Person Personalized<br/>Math Program
      </h1>
      <p class="mt-5 text-lg text-fg-subtle max-w-md">
        Build strong foundations with full teacher attention.
      </p>
      <a href="#book" class="mt-8 inline-block px-8 py-3 rounded-pill bg-brand text-white font-bold shadow-card hover:shadow-card-hover transition">
        Schedule an Evaluation
      </a>
    </div>
    <div class="relative">
      <img src="/hero.webp" alt="" class="rounded-md shadow-card w-full"/>
    </div>
  </div>
</section>
```

### 2. Trust strip / logo cloud

**Purpose**: borrowed credibility — "as seen in / used by".

```astro
<section class="border-y border-border bg-bg-pale">
  <div class="mx-auto max-w-[1240px] px-6 py-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
    <span class="text-sm text-fg-muted uppercase tracking-wider">Trusted by families across</span>
    <img src="/badge-1.svg" class="h-8 opacity-70" alt="..."/>
    <img src="/badge-2.svg" class="h-8 opacity-70" alt="..."/>
    <!-- ... -->
  </div>
</section>
```

### 3. Three-up feature grid

**Purpose**: pillar value props.
**Main-site reference**: "Personalized · Effective · Fun" tinted cards.

```astro
<section class="bg-bg">
  <div class="mx-auto max-w-[1240px] px-6 py-20">
    <h2 class="text-3xl md:text-4xl font-bold text-fg text-center">Personalized Learning, Real Progress</h2>
    <div class="mt-12 grid md:grid-cols-3 gap-6">
      <article class="rounded-md bg-brand-pale p-8">
        <img src="/icon-1.svg" class="w-12 h-12" alt=""/>
        <h3 class="mt-6 text-2xl font-bold text-fg">Personalized</h3>
        <p class="mt-3 text-fg-subtle leading-relaxed">Every child learns through a personalized plan.</p>
      </article>
      <article class="rounded-md bg-bg-soft p-8">…</article>
      <article class="rounded-md bg-warn p-8">…</article>
    </div>
  </div>
</section>
```

Keep the **alternating tinted backgrounds** (`bg-brand-pale` → `bg-bg-soft` → `bg-warn`) — that visual rhythm is part of the main site's identity.

### 4. Stat band

**Purpose**: hard numbers, social proof.
**Main-site reference**: brand-purple band with three big numbers.

```astro
<section class="bg-brand text-white">
  <div class="mx-auto max-w-[1240px] px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
    <div>
      <div class="text-5xl md:text-6xl font-bold">95%</div>
      <p class="mt-2 text-white/80">show measurable math improvement</p>
    </div>
    <!-- ... -->
  </div>
</section>
```

### 5. Testimonial

**Purpose**: parent / student voice.

```astro
<section class="bg-bg-pale">
  <div class="mx-auto max-w-[920px] px-6 py-20 text-center">
    <p class="text-2xl md:text-3xl font-bold text-fg leading-snug">
      "My daughter went from dreading math to asking for it."
    </p>
    <p class="mt-6 text-fg-muted">— Parent, Cupertino Campus</p>
  </div>
</section>
```

### 6. Pricing / program tiers

**Purpose**: comparison & action.

```astro
<section class="bg-bg">
  <div class="mx-auto max-w-[1240px] px-6 py-20">
    <h2 class="text-3xl md:text-4xl font-bold text-fg text-center">Programs</h2>
    <div class="mt-12 grid md:grid-cols-3 gap-6">
      <article class="rounded-md border border-border p-8 flex flex-col">…</article>
      <article class="rounded-md border-2 border-brand p-8 flex flex-col shadow-card-hover">
        <span class="self-start px-3 py-1 rounded-pill bg-brand text-white text-xs font-bold uppercase">Most popular</span>
        …
      </article>
      <article class="rounded-md border border-border p-8 flex flex-col">…</article>
    </div>
  </div>
</section>
```

### 7. FAQ

**Purpose**: deflect objections before the final CTA.

```astro
<section class="bg-bg-pale">
  <div class="mx-auto max-w-[860px] px-6 py-20">
    <h2 class="text-3xl font-bold text-fg text-center">Frequently asked</h2>
    <dl class="mt-10 space-y-4">
      <details class="rounded-md bg-bg p-6 border border-border">
        <summary class="font-bold text-fg cursor-pointer">How are sessions scheduled?</summary>
        <p class="mt-3 text-fg-subtle leading-relaxed">…</p>
      </details>
      <!-- ... -->
    </dl>
  </div>
</section>
```

### 8. Final CTA band

**Purpose**: single, unmissable conversion ask.

```astro
<section class="bg-brand text-white">
  <div class="mx-auto max-w-[1240px] px-6 py-20 text-center">
    <h2 class="text-3xl md:text-4xl font-bold">Ready to get started?</h2>
    <p class="mt-4 text-white/80">Book an evaluation in under 60 seconds.</p>
    <a href="#" class="mt-8 inline-block px-10 py-4 rounded-pill bg-white text-brand font-bold shadow-card hover:shadow-card-hover transition">
      Schedule an Evaluation
    </a>
  </div>
</section>
```

### 9. Footer

**Purpose**: navigation, contact, legal.
**Main-site reference**: 4-column grid, dark on light.

```astro
<footer class="bg-bg-pale border-t border-border">
  <div class="mx-auto max-w-[1240px] px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
    <div>
      <img src="/logo.svg" class="h-8" alt="Think Zone"/>
      <p class="mt-4 text-fg-muted">In-person personalized math.</p>
    </div>
    <nav>
      <h4 class="font-bold text-fg">Programs</h4>
      <ul class="mt-3 space-y-2 text-fg-muted">…</ul>
    </nav>
    <!-- ... -->
  </div>
  <div class="border-t border-border">
    <div class="mx-auto max-w-[1240px] px-6 py-5 text-xs text-fg-muted text-center">
      © 2026 Think Zone. All rights reserved.
    </div>
  </div>
</footer>
```

---

## Composition rules

- **Alternate surface tints** between adjacent sections so neighbors have
  different backgrounds (`bg-bg` → `bg-bg-pale` → `bg-bg` → `bg-brand-pale`).
  Avoid two `bg-bg` sections in a row — the page reads flat.
- **One primary CTA color per page**: pick `bg-brand` (purple) **or**
  `bg-cta` (red), don't mix them as primary. The other can appear once as a
  secondary action.
- **Vertical rhythm**: section padding `py-20` desktop, `py-14` mobile. The
  main site is consistent on this.
- **Headings**: `text-3xl md:text-4xl font-bold text-fg` for section H2.
  Don't drop `font-bold` — Montserrat at lighter weights reads weak.
- **Always combine with [[design-tokens]]**: every color / radius / shadow
  here references a token, never a raw hex.
- **After composing a page, run [[browser-verify]]** to confirm the layout
  works at all four breakpoints — section recipes are desktop-first and
  mobile needs visual checks.
