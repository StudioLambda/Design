import {
  AppShell,
  NavigationLink,
  Sidebar,
  SidebarGroup,
  SidebarToggle,
  Text,
} from '@studiolambda/design'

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

export function SidebarCollapse() {
  return (
    <AppShell
      nested
      sidebar={
        <Sidebar>
          <SidebarGroup label="Library">
            <NavigationLink
              href="#files"
              aria-current="page"
              icon={<Icon path="M10.5 2.5H5v13h8V5l-2.5-2.5Z" />}>
              Files
            </NavigationLink>
            <NavigationLink href="#done" icon={<Icon path="m4 9.5 3.5 3.5L14 5.5" />}>
              Done
            </NavigationLink>
          </SidebarGroup>
          <SidebarToggle />
        </Sidebar>
      }>
      <Text>Nothing here yet.</Text>
    </AppShell>
  )
}
