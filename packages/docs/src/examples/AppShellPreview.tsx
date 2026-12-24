import {
  AppShell,
  Button,
  Header,
  NavigationLink,
  Section,
  Sidebar,
  SidebarGroup,
  Text,
} from '@studiolambda/design'

export function AppShellPreview() {
  return (
    <AppShell
      nested
      navbar={
        <Header width="full" brand={<a href="#home">Studio</a>} actions={<Button>Sign out</Button>}>
          <NavigationLink href="#work" aria-current="page">
            Work
          </NavigationLink>
          <NavigationLink href="#reports">Reports</NavigationLink>
        </Header>
      }
      sidebar={
        <Sidebar>
          <SidebarGroup label="Work">
            <NavigationLink href="#projects" aria-current="page">
              Projects
            </NavigationLink>
            <NavigationLink href="#clients">Clients</NavigationLink>
            <NavigationLink href="#invoices">Invoices</NavigationLink>
          </SidebarGroup>
        </Sidebar>
      }
      aside={<Text tone="soft">Two people are here.</Text>}
      footer={
        <Text size="small" tone="soft">
          Studio Lambda, 2027
        </Text>
      }>
      <Section title="Projects" description="Everything under way, newest first.">
        <Text>Nothing is due this week.</Text>
      </Section>
    </AppShell>
  )
}
