import { AppShell, NavigationLink, Sidebar, SidebarGroup, Text } from '@studiolambda/design'

export function SidebarCollapsible() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar>
          <SidebarGroup label="Projects" collapsible="open">
            <NavigationLink href="#query" aria-current="page">
              Query
            </NavigationLink>
            <NavigationLink href="#router">Router</NavigationLink>
          </SidebarGroup>
          <SidebarGroup label="Clients" collapsible="closed">
            <NavigationLink href="#ostra">Ostra Radio</NavigationLink>
            <NavigationLink href="#kiln">Kiln Street</NavigationLink>
          </SidebarGroup>
          <SidebarGroup label="Archive" collapsible="closed">
            <NavigationLink href="#archive">Last year</NavigationLink>
          </SidebarGroup>
        </Sidebar>
      }>
      <Text>Open since March.</Text>
    </AppShell>
  )
}
