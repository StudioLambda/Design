import { Search } from 'lucide-react'
import {
  AppShell,
  Box,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
  Text,
} from '@studiolambda/design'

export function SidebarSheet() {
  return (
    <Box size="small">
      <AppShell
        nested
        sidebar={
          <Sidebar
            brand={<a href="#home">Studio</a>}
            actions={<SidebarButton icon={<Search size={18} />}>Search</SidebarButton>}>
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
