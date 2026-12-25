---
version: 1
slug: 'src-pages-ts'
primary_target: 'src/pages.tsx'
related_targets: []
---

# Showroom site

- **Scope:** every page of `packages/docs`: the overview, the components, the foundation, the recipes and the examples.
- **Mode:** Read, with a gallery as its index.
- **Audience and job:** Èrik, who knows React. Find a component in seconds, see it running, copy the code.
- **Constraints:** the look of erik.cat. Built from the library. Static, with no server.

## Direction contract

- **THESIS:** The library shows itself by being used: the site has the same bar, sidebar and search that an app
  made with it would have, and every picture of a component is the component.
- **OWN-WORLD:** White or near-black, one ink, soft fills. A thin card frames what is on display, and what is read
  stays on the page.
- **NAVIGATION:** Four parts in the bar. A part with many pages has a sidebar, where only the group of the current
  page is open. The search finds everything, also by the names that other libraries use.
- **FIRST VIEWPORT:** One large sentence, two ways on, and an example site in a window as wide as the page.
- **RECIPES:** A landing page taken apart, each part at its own size and working.
- **EXAMPLES:** A press opens the site itself. Its code is one press away and never in between.

## Signature

Opening a component or a recipe grows its stage into the next page, and the highlight of the bar slides to the
current part. Both are view transitions between documents, with no JavaScript.
