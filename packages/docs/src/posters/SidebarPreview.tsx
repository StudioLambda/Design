import { AppShell, NavigationLink, Sidebar, SidebarGroup } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'

export function SidebarPreview() {
  return (
    <Miniature width={560} height={330}>
      <AppShell
        nested
        sidebar={
          <Sidebar>
            <SidebarGroup>
              <NavigationLink href="#overview">Overview</NavigationLink>
            </SidebarGroup>
            <SidebarGroup label="Work">
              <NavigationLink href="#projects" aria-current="page">
                Projects
              </NavigationLink>
              <NavigationLink href="#clients">Clients</NavigationLink>
              <NavigationLink href="#invoices">Invoices</NavigationLink>
            </SidebarGroup>
          </Sidebar>
        }>
        <Blank block={150} lines={4} />
      </AppShell>
    </Miniature>
  )
}
