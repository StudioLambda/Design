# Tokens

Taken from the stylesheet of [erik.cat](https://erik.cat). The values started as the site's own, and the surfaces and shades are a scale of this library. The `--λ-*`
names are this library's. `packages/design/src/styles/tokens.css` is the source of truth: change values
there, and keep this file for the reasoning. Every token there has a `/** … */` comment that says what
it is for, and the Foundation page of the site shows it. The names hold a non-ASCII character, so the stylesheet has to be decoded as UTF-8.

## Color

Each token is one `light-dark()` value under `color-scheme: light dark`. An app forces a theme by
setting `color-scheme` on any element.

| Token                    | Light                     | Dark                      | Use                                  |
| ------------------------ | ------------------------- | ------------------------- | ------------------------------------ |
| `--λ-color-page`         | `#fff`                    | `#0e0e0e`                 | First surface, to read               |
| `--λ-color-card`         | `#f5f5f5`                 | `#171717`                 | Second surface, to work with         |
| `--λ-color-float`        | `#fff`                    | `#222222`                 | Third surface, over the others       |
| `--λ-color-ink`          | `#111`                    | `#f5f5f5`                 | Text, icons, focus, selected fill    |
| `--λ-color-primary`      | ink                       | ink                       | The brand of an app, set by the app  |
| `--λ-color-solid`        | from primary              | from primary              | Main action, what is chosen          |
| `--λ-color-solid-shift`  | from solid                | from solid                | What a solid mixes with, on hover    |
| `--λ-color-soft`         | `rgb(0 0 0 / 0.6)`        | `rgb(255 255 255 / 0.64)` | Secondary text                       |
| `--λ-color-hover`        | `rgb(0 0 0 / 0.04)`       | `rgb(255 255 255 / 0.05)` | Pointer over something with no fill  |
| `--λ-color-fill`         | `rgb(0 0 0 / 0.07)`       | `rgb(255 255 255 / 0.09)` | Control at rest                      |
| `--λ-color-active`       | `rgb(0 0 0 / 0.12)`       | `rgb(255 255 255 / 0.16)` | Selected, pressed, line, track       |
| `--λ-color-danger`       | `#be123c`                 | `#fb7185`                 | Error, irreversible action           |
| `--λ-color-danger-fill`  | `rgb(190 18 60 / 0.08)`   | `rgb(251 113 133 / 0.14)` | Behind danger text                   |
| `--λ-color-warning`      | `#a34a05`                 | `#fbbf24`                 | Something to be careful with         |
| `--λ-color-warning-fill` | `rgb(217 119 6 / 0.12)`   | `rgb(251 191 36 / 0.14)`  | Behind warning text                  |
| `--λ-color-success`      | `#157a3c`                 | `#4ade80`                 | A number that changed for the better |
| `--λ-color-glass`        | `rgb(255 255 255 / 0.74)` | `rgb(24 24 24 / 0.76)`    | Glass tint                           |
| `--λ-color-lip`          | `rgb(255 255 255 / 0.8)`  | `rgb(255 255 255 / 0.2)`  | Bright edge of glass                 |
| `--λ-color-veil`         | `rgb(255 255 255 / 0.4)`  | `rgb(14 14 14 / 0.5)`     | Over the page, behind a dialog       |
| `--λ-color-shade`        | `rgb(0 0 0 / 0.6)`        | `rgb(0 0 0 / 0.6)`        | Over a picture, behind text          |

Contrast of ink on the page is 18.9:1 in light and 17.7:1 in dark. Soft stays above 4.5:1 on each of the three
shades over each of the three surfaces. The lowest is active on a float in dark, at 5:1, so a stronger shade or a
lighter surface breaks it.

An app gives one primary color, and components never read it: they use solid, which is that color with its
luminance held to 0.16 or less in light and 0.25 or more in dark. That is 4.5:1 on all three surfaces and under
text in the color of the page, for any color, also under the pointer and pressed. It is worked out on `:root`, so an app sets the
primary color there and not on an element inside.

These are the only three hues of the library, and each keeps its meaning: rose for errors, for what cannot be undone and
for a number that got worse, amber for warnings, and green only for a number that got better, in a Trend.
Any other success, and information, stay in ink. Text or an icon always says it as well.

## Shape and size

| Token                | Value    | Use                         |
| -------------------- | -------- | --------------------------- |
| `--λ-radius-surface` | `18px`   | Cards and what floats       |
| `--λ-radius-large`   | `14px`   | Large controls              |
| `--λ-radius-control` | `12px`   | Buttons, tabs, inputs       |
| `--λ-radius-small`   | `8px`    | Tags                        |
| `--λ-radius-photo`   | `4px`    | Photographs                 |
| `--λ-size-target`    | `44px`   | Minimum height of a control |
| `--λ-size-small`     | `32px`   | Height of a small control   |
| `--λ-size-large`     | `52px`   | Height of a large control   |
| `--λ-size-column`    | `720px`  | Reading width               |
| `--λ-size-wide`      | `1120px` | Wide layouts                |
| `--λ-size-app`       | `1280px` | Apps with a Sidebar         |

Space has six steps: `--λ-space-tiny` (4px), `-small` (8px), `-medium` (16px), `-large` (32px), `-huge`
(48px) and `-section` (`clamp(6rem, 11vw, 10rem)`).

Room inside a surface has three: `--λ-inset-card` (`clamp(20px, 5vw, 32px)`), `--λ-inset-float` (24px) and
`--λ-inset-controls` (6px), around the controls of a menu, so that their corners nest.

Page gutters are `max(20px, safe area)`. Sections are `clamp(96px, 11vw, 160px)` apart. The site's one
main breakpoint is 700px. Components use container queries instead.

## Elevation

```css
--λ-shadow-float:
  0 0 0 0.5px light-dark(rgb(0 0 0 / 0.1), rgb(255 255 255 / 0.12)),
  0 2px 4px light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.4)),
  0 22px 48px -14px light-dark(rgb(0 0 0 / 0.24), rgb(0 0 0 / 0.8));

--λ-shadow-lift:
  0 2px 4px light-dark(rgb(0 0 0 / 0.2), rgb(0 0 0 / 0.5)),
  0 10px 20px -4px light-dark(rgb(0 0 0 / 0.26), rgb(0 0 0 / 0.65)),
  0 28px 48px -12px light-dark(rgb(0 0 0 / 0.42), rgb(0 0 0 / 0.9));

--λ-shadow-glass:
  inset 0 0 0 0.5px var(--λ-color-lip), 0 0 0 0.5px light-dark(rgb(0 0 0 / 0.1), rgb(0 0 0 / 0.5)),
  0 1px 2px light-dark(rgb(0 0 0 / 0.04), rgb(0 0 0 / 0.2)),
  0 12px 32px -12px light-dark(rgb(0 0 0 / 0.16), rgb(0 0 0 / 0.5));
```

`--λ-shadow-float` is for the third surface alone. A card has no shadow.

`--λ-shadow-lift` is for one picture in front of others, as in a Carousel with `overlap`.

The blur has two tokens: `--λ-blur-glass` (20px) and `--λ-blur-veil` (8px), for the page behind a
dialog.

Glass also needs `backdrop-filter: var(--λ-filter-glass)`. The dark tint is stronger than the light one,
so labels stay readable over bright photographs. Do it with the tint and not in the filter: a color
follows a forced `color-scheme` through `light-dark()`, and a filter cannot.

## Type

`--λ-font-sans` defaults to `system-ui, sans-serif`. The site uses Timeless Sans, a font file this
package does not ship: an app sets the token to its own font. `--λ-font-mono` is
`ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace`.

| Token              | Size                       | Line height | Weight     | Tracking   |
| ------------------ | -------------------------- | ----------- | ---------- | ---------- |
| `--λ-text-display` | `clamp(44px, 6.4vw, 80px)` | 1           | 600        | `-0.04em`  |
| `--λ-text-title`   | `clamp(38px, 4.6vw, 60px)` | 1.04        | 600        | `-0.032em` |
| `--λ-text-heading` | `clamp(28px, 2.4vw, 34px)` | 1.15        | 600        | `-0.022em` |
| `--λ-text-subhead` | `18px`                     | 1.35        | 600        | `-0.015em` |
| `--λ-text-body`    | `17px`                     | 1.5         | 400        | `0`        |
| `--λ-text-small`   | `15px`                     | 1.5         | 400 or 500 | `0`        |
| `--λ-text-caption` | `13px`                     | 1.5         | 400        | `0`        |

The tokens are in `rem`, so text follows the reader's font size setting. Headings use
`text-wrap: balance`. Icons are drawn on an 18px grid with a 1.75 stroke, round caps and joins, in
`currentColor`.

## Motion

| Token              | Use                  | Value                                  |
| ------------------ | -------------------- | -------------------------------------- |
| `--λ-motion-press` | A press              | `100ms cubic-bezier(0.2, 0, 0, 1)`     |
| `--λ-motion-hover` | Hover, color         | `200ms ease`                           |
| `--λ-motion-state` | State change         | `250ms ease`                           |
| `--λ-motion-enter` | Sheet or view enters | `550ms cubic-bezier(0.32, 0.72, 0, 1)` |
| `--λ-motion-leave` | Sheet or view leaves | `300ms cubic-bezier(0.32, 0.72, 0, 1)` |
| `--λ-motion-glide` | Moving highlight     | `500ms linear(…)`                      |

The site runs the last one as a spring, stiffness 260 and damping 30, with the `motion` package. The
`linear()` values sample that same spring, for CSS. Scripts take it from `design:springs`.
