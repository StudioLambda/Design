import {
  AppShell,
  Box,
  NavigationLink,
  Section,
  Sidebar,
  SidebarGroup,
  Text,
} from '@studiolambda/design'

export function AppShellNarrow() {
  return (
    <Box size="small">
      <AppShell
        nested
        sidebar={
          <Sidebar brand={<a href="#home">Studio</a>}>
            <SidebarGroup>
              <NavigationLink href="#projects" aria-current="page">
                Projects
              </NavigationLink>
              <NavigationLink href="#clients">Clients</NavigationLink>
            </SidebarGroup>
          </Sidebar>
        }
        aside={<Text tone="soft">Two people are here.</Text>}>
        <Section title="Projects">
          <Text>Nothing is due this week.</Text>
        </Section>
      </AppShell>
    </Box>
  )
}
