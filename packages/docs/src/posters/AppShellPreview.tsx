import {
  AppShell,
  Avatar,
  Header,
  Heading,
  NavigationLink,
  Sidebar,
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
        navbar={
          <Header
            width="full"
            brand={<a href="#home">Studio</a>}
            actions={<Avatar name="Ana Puig" />}>
            <NavigationLink href="#work" aria-current="page">
              Work
            </NavigationLink>
            <NavigationLink href="#reports">Reports</NavigationLink>
          </Header>
        }
        sidebar={
          <Sidebar>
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
          <Blank block={150} lines={3} />
        </Stack>
      </AppShell>
    </Miniature>
  )
}
