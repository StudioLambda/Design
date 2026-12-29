import { Check, File, Search } from 'lucide-react'
import {
  AppShell,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
  SidebarToggle,
  Text,
} from '@studiolambda/design'

export function SidebarCollapse() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar
          brand={<a href="#home">Studio</a>}
          actions={<SidebarButton icon={<Search size={18} />}>Search</SidebarButton>}>
          <SidebarGroup>
            <NavigationLink
              href="#files"
              icon={<File size={18} />}
              pages={
                <NavigationLink href="#drafts" aria-current="page">
                  Drafts
                </NavigationLink>
              }>
              Files
            </NavigationLink>
            <NavigationLink href="#done" icon={<Check size={18} />}>
              Done
            </NavigationLink>
          </SidebarGroup>
          <SidebarToggle />
        </Sidebar>
      }>
      <Text>Nothing here yet.</Text>
    </AppShell>
  )
}
