import {
  AppShell,
  Heading,
  NavigationLink,
  Sidebar,
  SidebarGroup,
  Stack,
  Text,
} from '@studiolambda/design'

export function SidebarPreview() {
  return (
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
