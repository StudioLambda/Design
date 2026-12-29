import { Search } from 'lucide-react'
import {
  AppShell,
  Heading,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
  Stack,
  Text,
} from '@studiolambda/design'

export function SidebarPreview() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar
          brand={<a href="#home">Studio</a>}
          actions={<SidebarButton icon={<Search size={18} />}>Search</SidebarButton>}>
          <SidebarGroup>
            <NavigationLink href="#overview">Overview</NavigationLink>
            <NavigationLink
              href="#projects"
              aria-current="page"
              pages={
                <>
                  <NavigationLink href="#query">Query</NavigationLink>
                  <NavigationLink href="#router">Router</NavigationLink>
                </>
              }>
              Projects
            </NavigationLink>
            <NavigationLink href="#clients">Clients</NavigationLink>
          </SidebarGroup>
        </Sidebar>
      }>
      <Stack gap="small">
        <Heading level={3}>Projects</Heading>
        <Text tone="soft">Everything under way, newest first.</Text>
      </Stack>
    </AppShell>
  )
}
