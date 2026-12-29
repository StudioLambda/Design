import {
  AppShell,
  Avatar,
  Heading,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
  Stack,
} from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'

export function AppShellPreview() {
  return (
    <Miniature width={680} height={437}>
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
              <NavigationLink href="#team">Team</NavigationLink>
            </SidebarGroup>
          </Sidebar>
        }>
        <Stack gap="large">
          <Heading level={4} size="subhead">
            Projects
          </Heading>
          <Blank block={190} lines={3} />
        </Stack>
      </AppShell>
    </Miniature>
  )
}
