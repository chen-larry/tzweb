# Static assets

Drop image / icon / logo files into the matching subfolder. Anything in
`public/` is served at the same path under the site root, so a file at
`public/assets/logo/main.svg` is reachable as `/assets/logo/main.svg`.

## Folders

| Folder            | Put here                                                  |
| ----------------- | --------------------------------------------------------- |
| `logo/`           | All logo variants — color / white / mono / wordmark / favicon |
| `photos/`         | Photographic content — hero, campus, classroom, students  |
| `icons/`          | Single-purpose icons (UI affordance, feature illustrations) |
| `illustrations/`  | Vector or raster illustrations larger than an icon        |

## Naming

Lowercase, kebab-case, descriptive:

```
logo/main.svg
logo/main-white.svg
logo/wordmark.svg
logo/favicon.svg

photos/hero-classroom.webp
photos/campus-cupertino-exterior.webp
photos/teacher-student-1.webp

icons/feature-personalized.svg
icons/feature-effective.svg
icons/feature-fun.svg

illustrations/empty-state.svg
```

## Format priority

| Use case        | First choice              | Fallback         |
| --------------- | ------------------------- | ---------------- |
| Logo            | `.svg`                    | `.png` (transparent) |
| Photography     | `.webp`                   | `.jpg`           |
| Icons           | `.svg`                    | `.png` (transparent) |
| Favicon         | `.svg` + `.ico`           |                  |

SVG is preferred for anything line-art so it stays crisp at any DPR.
For photos, WebP cuts file size 25–35% vs JPG with the same visual quality.

## How to reference in markup

```html
<img src="/assets/logo/main.svg" alt="Think Zone" />
<img src="/assets/photos/hero-classroom.webp" alt="..." width="800" height="600" />
```

No import needed — they are served directly.
