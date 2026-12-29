import {
  AppShell,
  Avatar,
  NavigationLink,
  Section,
  Sidebar,
  SidebarButton,
  SidebarGroup,
  Text,
} from '@studiolambda/design'

export function AppShellPreview() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar
          brand={<a href="#home">Studio</a>}
          footer={
            <SidebarButton icon={<Avatar size="small" name="Ana Puig" aria-hidden />}>
              Ana Puig
            </SidebarButton>
          }>
          <SidebarGroup>
            <NavigationLink href="#projects" aria-current="page">
              Projects
            </NavigationLink>
            <NavigationLink href="#clients">Clients</NavigationLink>
            <NavigationLink href="#invoices">Invoices</NavigationLink>
          </SidebarGroup>
        </Sidebar>
      }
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
