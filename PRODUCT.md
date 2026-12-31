# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Èrik C. Forés, building his own and StudioLambda's React apps. He knows React well and comes
to the showroom to see a component, check its variants and copy the code for it.

## Product Purpose

`@studiolambda/design` gives those apps one shared look and one set of components. The showroom site
shows every component running, beside the code that produces it. It succeeds when an app can be built
from the package without writing its own basic components, and when the right component and its code
can be found in seconds.

## Positioning

Components are server-first: they render in React Server Components and send no JavaScript unless they
need it. Styling is plain CSS and the only runtime dependency is `motion`.

## Operating Context

- An npm workspace. The library is `packages/design` and the showroom is `packages/docs`.
- The showroom is a static site. It also serves as the place where components are checked by hand.

## Capabilities and Constraints

- React 19.3 or later, Vite, Oxc and CSS Modules.
- Light and dark follow the visitor's system setting. An app can force either.
- The package ships no font. An app sets its own.
- MIT license, as Query and router.
- The site is hosted on Cloudflare Pages, at design.λ.studio.

## Brand Commitments

- The look of [erik.cat](https://erik.cat), kept faithfully: black, white and opacity, soft fills, no
  accent color of its own. An app may give the main action and what is chosen the color of its brand. Rose marks errors, irreversible actions, someone offline and a number that got worse,
  amber warnings and someone away, and green a number that got better.
- The `.cat` domain stands for Catalan. Use no cat logo, illustration, pun or theme.

## Evidence on Hand

- The components themselves, running.
- No users, testimonials, benchmarks or download figures exist. Do not invent any.

## Product Principles

1. Show the real component. An example is always live, never a picture.
2. Assume React knowledge. Explain what is particular to this library and skip the rest.
3. The showroom is built from the library, so it proves the library.
4. Fewer components and fewer props, each one finished.

## Accessibility & Inclusion

Text contrast of at least 4.5:1, targets of at least 44px, visible focus, and support for reduced
motion, reduced transparency and forced colors.
