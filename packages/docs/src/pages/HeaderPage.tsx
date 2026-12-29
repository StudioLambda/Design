import {
  type HeaderMarkProps,
  type HeaderProps,
  type NavigationLinkProps,
} from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Header.
 */
export function HeaderPage() {
  return (
    <>
      <Example name="HeaderSticky" title="Staying in view">
        At the start of the page the bar has no surface and is in line with the content. It turns to
        glass once the page moves behind it. The glass reaches past the content, so what is in the
        bar stays where it is. It needs 8px of room above and at its sides, which AppShell gives.
        Put it directly in the element that holds the page. Mark the current page with aria-current
        on its NavigationLink, which takes every attribute of a link.
      </Example>
      <Example name="HeaderBottom" title="At the bottom">
        With placement it floats above the bottom edge, as wide as its links. Put it last in the
        element that holds the page. The highlight slides when aria-current moves to another link,
        as long as the router of the app keeps the Header on the page.
      </Example>
      <Example name="HeaderSections" title="Following the sections">
        Give a link the id of its part of the page as its section. A fainter fill then goes from
        link to link with the scroll, next to the highlight of the current page.
      </Example>
      <Example name="HeaderViews" title="Changing with the page">
        Name what the bar shows with view. When the name changes, the bar glides to its new size and
        the contents blur into each other. The highlight goes to the HeaderMark of the other view.
      </Example>
      <Example name="HeaderNarrow" title="In a narrow space">
        The navigation moves to its own row. Links that do not fit scroll sideways.
      </Example>
      <Example name="HeaderMenu" title="With a menu">
        Name the menu when there are more links than a phone fits. They go behind a button while the
        bar is narrower than 56rem, and are in the bar when there is room.
      </Example>
      <PropList<HeaderProps, 'header'>
        element="header"
        items={{
          brand: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'The name or logo of the app, at the start.',
          },
          actions: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'Buttons at the end of the bar.',
          },
          label: {
            type: 'string',
            initial: "'Main'",
            text: 'Name of the navigation for screen readers.',
          },
          menu: {
            type: 'string',
            initial: 'none, and the links stay in view',
            text: 'Name of the button that opens the links while the bar is narrower than 56rem.',
          },
          placement: {
            type: "'top' | 'bottom'",
            initial: "'top'",
            text: 'The edge of the screen it stays at.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How roomy it is. A small one is for a tool that needs its room. A large one is as the medium one while the bar is narrower than 56rem.',
          },
          width: {
            type: "'reading' | 'wide' | 'app' | 'full'",
            initial: "'wide'",
            text: 'The most room it takes at the top. Give it the size of the Container below, or the width of the AppShell around.',
          },
          viewTransitionName: {
            type: 'string',
            initial: 'none',
            text: 'Name of the bar in a view transition, which keeps it in place between two pages.',
          },
          view: {
            type: 'string',
            initial: 'none',
            text: 'Name of what the bar shows. When it changes, the bar glides from one to the other.',
          },
        }}
      />
      <PropList<NavigationLinkProps, 'a'>
        title="NavigationLink"
        element="a"
        items={{
          icon: { type: 'ReactNode', initial: 'none', text: 'Icon in front of the text.' },
          section: {
            type: 'string',
            initial: 'none',
            text: 'The id of its part of this page, which a fill in the Header follows.',
          },
          pages: { type: 'ReactNode', initial: 'none', text: 'Only used in a Sidebar.' },
        }}
      />
      <PropList<HeaderMarkProps>
        title="HeaderMark"
        items={{
          children: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What is drawn on the fill, such as how much is read.',
          },
        }}
      />
    </>
  )
}
