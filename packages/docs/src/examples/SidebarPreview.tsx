import {
  Heading,
  Sidebar,
  SidebarGroup,
  SidebarLayout,
  SidebarLink,
  Stack,
  Text,
} from '@studiolambda/design'

export function SidebarPreview() {
  return (
    <SidebarLayout>
      <Sidebar>
        <SidebarGroup>
          <SidebarLink href="#overview">Overview</SidebarLink>
        </SidebarGroup>
        <SidebarGroup label="Work">
          <SidebarLink href="#projects" aria-current="page">
            Projects
          </SidebarLink>
          <SidebarLink href="#clients">Clients</SidebarLink>
        </SidebarGroup>
      </Sidebar>
      <Stack gap="small">
        <Heading level={3}>Projects</Heading>
        <Text tone="soft">Everything under way, newest first.</Text>
      </Stack>
    </SidebarLayout>
  )
}
