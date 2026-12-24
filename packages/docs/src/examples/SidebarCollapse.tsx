import { Check, File } from 'lucide-react'
import {
  AppShell,
  NavigationLink,
  Sidebar,
  SidebarGroup,
  SidebarToggle,
  Text,
} from '@studiolambda/design'

export function SidebarCollapse() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar>
          <SidebarGroup label="Library">
            <NavigationLink href="#files" aria-current="page" icon={<File size={18} />}>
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
