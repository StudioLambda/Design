import {
  type SidebarGroupProps,
  type NavigationLinkProps,
  type SidebarButtonProps,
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
      <Example name="SidebarPages" isWide title="With pages inside pages">
        Give a link its pages, to any depth. They show while the current page is among them, so only
        the way to it is open, and the menu stays short. Each part has a page of its own: that is
        what a press on it opens.
      </Example>
      <Example name="SidebarSheet" title="In a narrow space">
        Under 40rem the brand and the actions are a bar that stays at the top, with a button that
        opens the links over the page. Without them there is only the button. The width is that of
        the AppShell, so it always needs one. With a client router, call hidePopover() on its ref
        when the path changes, so that a new page closes it.
      </Example>
      <Example name="SidebarCollapse" isWide title="Collapsing to icons">
        Add a SidebarToggle after the groups, and an icon to every link. Collapsed, the names are
        still there for screen readers. Start with defaultCollapsed when the visitor chose it
        before.
      </Example>
      <Example name="SidebarCollapsible" isWide title="With many groups">
        For parts that have no page of their own, give each group collapsible. Start the one of the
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
          brand: {
            type: 'ReactNode',
            initial: 'none',
            text: 'The name or logo of the app, over the links. The app then needs no Header.',
          },
          actions: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What the whole app has at hand, such as a search. Below the brand, or icons beside it in a narrow space.',
          },
          footer: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What is always at the bottom, such as the account.',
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
          pages: {
            type: 'ReactNode',
            initial: 'none',
            text: 'The pages inside this one, as more links. They show while the current page is among them.',
          },
        }}
      />
      <PropList<SidebarButtonProps, 'button'>
        title="SidebarButton"
        element="button"
        items={{
          icon: { type: 'ReactNode', text: 'Icon or small Avatar in front of the label.' },
          command: {
            type: "'show-modal' | 'close' | 'request-close'",
            initial: 'none',
            text: 'What to do to the dialog named by commandFor.',
          },
          commandFor: { type: 'string', initial: 'none', text: 'The id of that dialog.' },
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
