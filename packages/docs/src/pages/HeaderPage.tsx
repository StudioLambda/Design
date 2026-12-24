import { type HeaderProps, type NavigationLinkProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Header.
 */
export function HeaderPage() {
  return (
    <>
      <Example name="HeaderSticky" title="Staying in view">
        The bar stays while its parent scrolls, so put it directly in the element that holds the
        page. Mark the current page with aria-current on its NavigationLink, which takes every
        attribute of a link.
      </Example>
      <Example name="HeaderBottom" title="At the bottom">
        With placement it floats above the bottom edge, as wide as its links. Put it last in the
        element that holds the page. The highlight slides when aria-current moves to another link,
        as long as the router of the app keeps the Header on the page.
      </Example>
      <Example name="HeaderNarrow" title="In a narrow space">
        The navigation moves to its own row. Links that do not fit scroll sideways.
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
          placement: {
            type: "'top' | 'bottom'",
            initial: "'top'",
            text: 'The edge of the screen it stays at.',
          },
          viewTransitionName: {
            type: 'string',
            initial: 'none',
            text: 'Name of the bar in a view transition, which keeps it in place between two pages.',
          },
        }}
      />
      <PropList<NavigationLinkProps, 'a'>
        title="NavigationLink"
        element="a"
        items={{
          icon: { type: 'ReactNode', initial: 'none', text: 'Icon in front of the text.' },
        }}
      />
    </>
  )
}
