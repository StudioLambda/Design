import {
  type SidebarGroupProps,
  type NavigationLinkProps,
  type SidebarProps,
  type SidebarToggleProps,
} from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Sidebar.
 */
export function SidebarPage() {
  return (
    <>
      <Example name="SidebarSheet" title="In a narrow space">
        Under 40rem the sidebar is a button that opens it over the page. The width is that of the
        AppShell, so it always needs one. With a client router, call hidePopover() on its ref when
        the path changes, so that a new page closes it.
      </Example>
      <Example name="SidebarCollapse" isWide title="Collapsing to icons">
        Add a SidebarToggle after the groups, and an icon to every link. Collapsed, the names are
        still there for screen readers. Start with defaultCollapsed when the visitor chose it
        before.
      </Example>
      <Example name="SidebarCollapsible" isWide title="With many links">
        When there are more links than fit, give each group collapsible. Start the one of the
        current page open and the others closed, so every link is two presses away at most.
      </Example>
      <PropList<SidebarProps, 'nav'>
        element="nav"
        items={{
          label: {
            type: 'string',
            initial: "'Menu'",
            text: 'Name of the navigation for screen readers, and the text of the button that opens it.',
          },
        }}
      />
      <PropList<SidebarGroupProps, 'div'>
        title="SidebarGroup"
        items={{
          label: { type: 'string', initial: 'none', text: 'Title of the group.' },
          collapsible: {
            type: "'open' | 'closed'",
            initial: 'none',
            text: 'Lets the visitor open and close the group by its label, and says how it starts.',
          },
        }}
      />
      <PropList<NavigationLinkProps, 'a'>
        title="NavigationLink"
        element="a"
        items={{
          icon: { type: 'ReactNode', initial: 'none', text: 'Icon in front of the text.' },
          section: { type: 'string', initial: 'none', text: 'Only used in a Header.' },
        }}
      />
      <PropList<SidebarToggleProps, 'button'>
        title="SidebarToggle"
        element="button"
        items={{
          defaultCollapsed: {
            type: 'boolean',
            initial: 'false',
            text: 'Whether the sidebar starts collapsed.',
          },
          onChange: {
            type: '(isCollapsed: boolean) => void',
            initial: 'nothing',
            text: 'Called when it is pressed, to remember the choice.',
          },
        }}
      />
    </>
  )
}
