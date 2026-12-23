# Tokens

Taken from the stylesheet of [erik.cat](https://erik.cat). The values are the site's own. The `--eds-*`
names are this library's. `packages/design/src/styles/tokens.css` is the source of truth: change values
there, and keep this file for the reasoning. Every token there has a `/** … */` comment that says what
it is for, and the Foundation page of the site shows it.

## Color

Each token is one `light-dark()` value under `color-scheme: light dark`. An app forces a theme by
setting `color-scheme` on any element.

| Token                 | Light                     | Dark                      | Use                                |
| --------------------- | ------------------------- | ------------------------- | ---------------------------------- |
| `--eds-color-bg`      | `#fff`                    | `#151515`                 | Page                               |
| `--eds-color-panel`   | `#fff`                    | `#1f1f1f`                 | Raised surface                     |
| `--eds-color-ink`     | `#111`                    | `#f5f5f5`                 | Text, icons, focus, selected fill  |
| `--eds-color-soft`    | `rgb(0 0 0 / 0.6)`        | `rgb(255 255 255 / 0.64)` | Secondary text                     |
| `--eds-color-hover`   | `rgb(0 0 0 / 0.04)`       | `rgb(255 255 255 / 0.06)` | Hover on a bare item               |
| `--eds-color-fill`    | `rgb(0 0 0 / 0.05)`       | `rgb(255 255 255 / 0.08)` | Control at rest                    |
| `--eds-color-thumb`   | `rgb(0 0 0 / 0.1)`        | `rgb(255 255 255 / 0.17)` | Control on hover, moving highlight |
| `--eds-color-current` | `rgb(0 0 0 / 0.17)`       | `rgb(255 255 255 / 0.26)` | Current page in a bar              |
| `--eds-color-glass`   | `rgb(255 255 255 / 0.45)` | `rgb(24 24 24 / 0.28)`    | Glass tint                         |
| `--eds-color-lip`     | `rgb(255 255 255 / 0.8)`  | `rgb(255 255 255 / 0.2)`  | Bright edge of glass               |
| `--eds-color-veil`    | `rgb(255 255 255 / 0.4)`  | `rgb(21 21 21 / 0.5)`     | Over the page, behind a dialog     |

Contrast on the page background: ink 18.9:1 light and 16.8:1 dark, soft 5.7:1 light and 7.9:1 dark.
Soft stays above 4.5:1 on fills and panels.

The site has no error or success color. When a component needs one, settle it with the user first.

## Shape and size

| Token                  | Value    | Use                         |
| ---------------------- | -------- | --------------------------- |
| `--eds-radius-surface` | `18px`   | Floating bars, sheets       |
| `--eds-radius-panel`   | `14px`   | Panels, code                |
| `--eds-radius-control` | `12px`   | Buttons, tabs, inputs       |
| `--eds-radius-small`   | `8px`    | Tags                        |
| `--eds-radius-photo`   | `4px`    | Photographs                 |
| `--eds-size-target`    | `44px`   | Minimum height of a control |
| `--eds-size-column`    | `720px`  | Reading width               |
| `--eds-size-wide`      | `1120px` | Wide layouts                |

Space has six steps: `--eds-space-tiny` (4px), `-small` (8px), `-medium` (16px), `-large` (24px), `-huge`
(48px) and `-section` (`clamp(6rem, 11vw, 10rem)`).

Page gutters are `max(20px, safe area)`. Sections are `clamp(96px, 11vw, 160px)` apart. The site's one
main breakpoint is 700px. Components use container queries instead.

## Elevation

```css
--eds-shadow-raise:
  0 0 0 0.5px light-dark(rgb(0 0 0 / 0.1), rgb(255 255 255 / 0.12)),
  0 2px 4px light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.4)),
  0 22px 48px -14px light-dark(rgb(0 0 0 / 0.24), rgb(0 0 0 / 0.8));

--eds-shadow-glass:
  inset 0 0 0 0.5px var(--eds-color-lip), inset 0 1px 0 var(--eds-color-lip),
  0 1px 2px rgb(0 0 0 / 0.14), 0 16px 40px -8px rgb(0 0 0 / 0.32);
```

The blur has two tokens: `--eds-blur-glass` (12px) and `--eds-blur-veil` (8px), for the page behind a
dialog.

Glass also needs `backdrop-filter: var(--eds-filter-glass)`. In dark it adds `brightness(0.55)`, so labels
stay readable over bright photographs. A filter cannot follow `color-scheme`, so it switches with
`prefers-color-scheme`, and an app that forces a theme sets the token itself.

## Type

`--eds-font-sans` defaults to `system-ui, sans-serif`. The site uses Timeless Sans, a font file this
package does not ship: an app sets the token to its own font. `--eds-font-mono` is
`ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace`.

| Token                | Size                       | Line height | Weight     | Tracking   |
| -------------------- | -------------------------- | ----------- | ---------- | ---------- |
| `--eds-text-title`   | `clamp(38px, 4.6vw, 60px)` | 1.04        | 600        | `-0.032em` |
| `--eds-text-heading` | `clamp(28px, 2.4vw, 34px)` | 1.15        | 600        | `-0.022em` |
| `--eds-text-subhead` | `18px`                     | 1.35        | 600        | `-0.015em` |
| `--eds-text-body`    | `17px`                     | 1.5         | 400        | `0`        |
| `--eds-text-small`   | `15px`                     | 1.5         | 400 or 500 | `0`        |
| `--eds-text-caption` | `13px`                     | 1.5         | 400        | `0`        |

The tokens are in `rem`, so text follows the reader's font size setting. Headings use
`text-wrap: balance`. Icons are drawn on an 18px grid with a 1.75 stroke, round caps and joins, in
`currentColor`.

## Motion

| Token                | Use                  | Value                                    |
| -------------------- | -------------------- | ---------------------------------------- |
| `--eds-motion-hover` | Hover, color         | `200ms ease`                             |
| `--eds-motion-state` | State change         | `250ms ease`                             |
| `--eds-motion-enter` | Sheet or view enters | `550ms cubic-bezier(0.32, 0.72, 0, 1)`   |
| `--eds-motion-leave` | Sheet or view leaves | `420ms cubic-bezier(0.32, 0, 0.67, 0.3)` |
| `--eds-motion-glide` | Moving highlight     | `500ms linear(…)`                        |

The site runs the last one as a spring, stiffness 260 and damping 30, with the `motion` package. The
`linear()` values sample that same spring, for CSS. Code that uses `motion` takes it from `design:springs`.
