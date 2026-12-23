import { Sidebar, SidebarGroup, SidebarLayout, SidebarLink, Text } from '@studiolambda/design'

function Icon({ path }: { path: string }) {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export function SidebarIcons() {
  return (
    <SidebarLayout>
      <Sidebar>
        <SidebarGroup label="Library">
          <SidebarLink
            href="#files"
            aria-current="page"
            icon={<Icon path="M10.5 2.5H5v13h8V5l-2.5-2.5Z" />}>
            Files
          </SidebarLink>
          <SidebarLink href="#done" icon={<Icon path="m4 9.5 3.5 3.5L14 5.5" />}>
            Done
          </SidebarLink>
        </SidebarGroup>
      </Sidebar>
      <Text>Nothing here yet.</Text>
    </SidebarLayout>
  )
}
