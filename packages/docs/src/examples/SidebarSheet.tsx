import { Sidebar, SidebarGroup, SidebarLayout, SidebarLink, Text } from '@studiolambda/design'

export function SidebarSheet() {
  return (
    <div style={{ width: 272 }}>
      <SidebarLayout>
        <Sidebar label="Settings">
          <SidebarGroup>
            <SidebarLink href="#profile" aria-current="page">
              Profile
            </SidebarLink>
            <SidebarLink href="#members">Members</SidebarLink>
            <SidebarLink href="#billing">Billing</SidebarLink>
          </SidebarGroup>
        </Sidebar>
        <Text>Your name and photo.</Text>
      </SidebarLayout>
    </div>
  )
}
