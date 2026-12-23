import {
  type SidebarGroupProps,
  type SidebarLinkProps,
  type SidebarProps,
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
        Under 32rem the sidebar is a button that opens it over the page. The width is that of the
        SidebarLayout, so it always needs one. With a client router, give the Sidebar the path as
        its key, so that a new page closes it.
      </Example>
      <Example name="SidebarIcons" title="With icons">
        Pass an icon to each SidebarLink of a group, or to none, so that the labels line up. The
        label of a SidebarGroup is optional.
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
        }}
      />
      <PropList<SidebarLinkProps, 'a'>
        title="SidebarLink"
        element="a"
        items={{
          icon: { type: 'ReactNode', initial: 'none', text: 'Icon in front of the text.' },
        }}
      />
    </>
  )
}
