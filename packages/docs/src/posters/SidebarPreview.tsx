import { Search } from 'lucide-react'
import {
  AppShell,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
} from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'

export function SidebarPreview() {
  return (
    <Miniature width={680} height={401}>
      <AppShell
        nested
        sidebar={
          <Sidebar
            brand={<a href="#home">Studio</a>}
            actions={<SidebarButton icon={<Search size={18} />}>Search</SidebarButton>}>
            <SidebarGroup>
              <NavigationLink href="#overview">Overview</NavigationLink>
              <NavigationLink
                href="#projects"
                pages={
                  <>
                    <NavigationLink href="#query" aria-current="page">
                      Query
                    </NavigationLink>
                    <NavigationLink href="#router">Router</NavigationLink>
                  </>
                }>
                Projects
              </NavigationLink>
              <NavigationLink href="#clients">Clients</NavigationLink>
            </SidebarGroup>
          </Sidebar>
        }>
        <Blank block={210} lines={4} />
      </AppShell>
    </Miniature>
  )
}
