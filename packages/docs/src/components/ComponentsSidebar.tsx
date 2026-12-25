import { NavigationLink, Sidebar, SidebarGroup } from '@studiolambda/design'
import { catalogue } from 'docs:catalogue'

/**
 * Props for the ComponentsSidebar component.
 */
export interface ComponentsSidebarProps {
  /**
   * Path of the page being shown.
   */
  readonly path: string
}

/**
 * Renders the way through the components: one group for each purpose, with
 * the one of this page open.
 *
 * @param props - The path of the page.
 */
export function ComponentsSidebar({ path }: ComponentsSidebarProps) {
  return (
    <Sidebar label="Components">
      <SidebarGroup>
        <NavigationLink
          href="/components/"
          aria-current={path === '/components/' ? 'page' : undefined}>
          All components
        </NavigationLink>
      </SidebarGroup>
      {catalogue.map(({ title, entries }) => (
        <SidebarGroup
          key={title}
          label={title}
          collapsible={entries.some((entry) => entry.path === path) ? 'open' : 'closed'}>
          {entries.map((entry) => (
            <NavigationLink
              key={entry.path}
              href={entry.path}
              aria-current={entry.path === path ? 'page' : undefined}>
              {entry.title}
            </NavigationLink>
          ))}
        </SidebarGroup>
      ))}
    </Sidebar>
  )
}
