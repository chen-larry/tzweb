---
name: responsive-check
description: Checklist to walk after [[browser-verify]] captures screenshots. Trigger after every UI change, before marking the task done. Describes WHAT to look for in the screenshots; browser-verify produces them.
metadata:
  type: review-checklist
---

# responsive-check

Four breakpoints, captured by [[browser-verify]]:

| Width   | Bucket  | Watch for                              |
| ------- | ------- | -------------------------------------- |
| 375px   | mobile  | one-column reflow, tap targets ≥ 44px  |
| 768px   | tablet  | two-column where reasonable            |
| 1280px  | laptop  | default desktop layout                 |
| 1920px  | desktop | content max-width, no empty wastelands |

## Checklist (walk after every UI change)

- [ ] No horizontal scroll at 375 — usually a fixed-width child or oversize image
- [ ] Hero `<h1>` doesn't break into 4+ lines on mobile — use `text-4xl md:text-6xl`
- [ ] Images have `max-w-full` or explicit aspect ratio (no layout shift)
- [ ] Hero stacks vertically on mobile (`flex-col md:flex-row` or `grid md:grid-cols-2`)
- [ ] Tap targets ≥ 44×44px at 375
- [ ] No two adjacent sections share the same background
- [ ] Tinted-bg cards (`bg-brand-pale`, `bg-warn-soft`) have readable text contrast
- [ ] Footer reflows: `grid-cols-2 md:grid-cols-4`, not always 4

## Workflow

1. Invoke [[browser-verify]]
2. Read each PNG, walk this checklist
3. Fix issues, re-screenshot only the affected breakpoint
4. Only mark the task done when all four breakpoints pass
