import { AppShell, Box, NavigationLink, Sidebar, SidebarGroup, Text } from '@studiolambda/design'

export function SidebarSheet() {
  return (
    <Box size="small">
      <AppShell
        nested
        sidebar={
          <Sidebar label="Settings">
            <SidebarGroup>
              <NavigationLink href="#profile" aria-current="page">
                Profile
              </NavigationLink>
              <NavigationLink href="#members">Members</NavigationLink>
              <NavigationLink href="#billing">Billing</NavigationLink>
            </SidebarGroup>
          </Sidebar>
        }>
        <Text>Your name and photo.</Text>
      </AppShell>
    </Box>
  )
}
