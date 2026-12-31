# @studiolambda/design

> A server-first React design system in plain CSS

Components for anything from a landing page to a full application, in black, white and opacity, with
room for one color of yours.

- **Server first.** Components render in React Server Components, and send JavaScript only when they
  need it.
- **Plain CSS.** One stylesheet in cascade layers, so your own styles always win.
- **Native platform.** Dialogs, popovers and forms are the ones of the browser.
- **One runtime dependency**, [`motion`](https://motion.dev), and only Toaster, TagInput and
  FileUpload load it.

## Installation

```sh
npm install @studiolambda/design
```

It needs React 19.3 or later, and a bundler that understands `'use client'`.

## Usage

Import the styles once, and the components where you need them:

```tsx
import '@studiolambda/design/styles.css'
import { Box, Button, Field, Form, Input, Stack } from '@studiolambda/design'

async function subscribe(data: FormData) {
  await fetch('/subscribe', { method: 'POST', body: data })
}

export function Subscribe() {
  return (
    <Box surface="card" size="small">
      <Form action={subscribe}>
        <Stack>
          <Field label="Email" name="email" required>
            <Input type="email" />
          </Field>
          <Button type="submit" variant="solid">
            Subscribe
          </Button>
        </Stack>
      </Form>
    </Box>
  )
}
```

The button shows a spinner and ignores further presses until the promise settles. So does every other
component that takes an `action`.

## Fewer styles

`styles.css` has the styles of every component, about 24 KB with gzip or 20 KB with Brotli. For a site
that uses a few of them, import one file for each in its place, from a stylesheet of your own:

```css
@import '@studiolambda/design/styles/Button.css';
@import '@studiolambda/design/styles/Dialog.css';
```

Each file also brings the tokens and what the component is made of, and your bundler keeps one copy
of what they share.

## Theme

Light and dark follow the visitor. To force one, set `color-scheme` on any element:

```css
:root {
  color-scheme: dark;
}
```

The tokens are custom properties that start with `--λ-`. The package ships no font, so set yours:

```css
:root {
  --λ-font-sans: 'Inter', sans-serif;
}
```

The main action and what is chosen are ink. Give them the color of your brand with one property, on
`:root`:

```css
:root {
  --λ-color-primary: #f97316;
}
```

One color is enough for light and dark. It turns darker or lighter where its text could not be read,
so a bright yellow is a dark one in light. Change it from a script, and the page follows at once.

## License

[MIT](LICENSE)
