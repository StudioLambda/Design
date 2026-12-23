---
version: 1
slug: 'src-pages-ts'
primary_target: 'src/pages.ts'
related_targets: []
---

# Showroom site

- **Scope:** every page of `packages/docs`: overview, foundation and one page for each component.
- **Mode:** Read, with a gallery as its index.
- **Audience and job:** Èrik, who knows React. See a component running, check its variants, copy the code.
- **Constraints:** the look of erik.cat, kept faithfully. Built from the library. Static, with no server.

## Direction contract

- **THESIS:** The showroom floor. The index is the components themselves, running at display size. It
  refuses the documentation default of a sidebar of names beside a column of prose.
- **OWN-WORLD:** White or near-black, one ink, soft fills. Recessed stages hold live pieces, raised
  panels hold code, and one glass dock floats at the bottom with a highlight that slides.
- **STORY:** See every piece at once, open one, find it in light and dark, copy its code.
- **FIRST VIEWPORT:** Title and one sentence at the top left. The first row of the gallery starts
  directly below, with a large Heading stage beside a narrow Text stage. The dock is centred at the
  bottom and its Components button opens the full list.
- **FORM:** Gallery index, then specimen pages. seed: none (pinned) "Keep it faithfully", "a showroom
  documentation site where we can see examples of each component we design"
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Signature

Opening a component grows its stage from the gallery into the page. The dock's highlight slides to the
current section. Both are view transitions between documents, with no JavaScript.
