'use client'

import { useState } from 'react'
import { BedDouble, House, Settings } from 'lucide-react'
import { AppShell, NavigationLink, Sidebar, SidebarGroup, Text } from '@studiolambda/design'

export function SidebarPages() {
  const [page, setPage] = useState('Beds')

  function toLinkProps(name: string) {
    return {
      'href': `#${name.toLowerCase()}`,
      'aria-current': name === page ? ('page' as const) : undefined,
      'onClick': () => setPage(name),
      'children': name,
    }
  }

  return (
    <AppShell
      nested
      sidebar={
        <Sidebar>
          <SidebarGroup>
            <NavigationLink {...toLinkProps('Home')} icon={<House size={18} />} />
            <NavigationLink
              {...toLinkProps('Huts')}
              icon={<BedDouble size={18} />}
              pages={
                <>
                  <NavigationLink
                    {...toLinkProps('Pla d’Avets')}
                    pages={
                      <>
                        <NavigationLink {...toLinkProps('Beds')} />
                        <NavigationLink {...toLinkProps('Dinners')} />
                      </>
                    }
                  />
                  <NavigationLink {...toLinkProps('Cim Blanc')} />
                </>
              }
            />
            <NavigationLink
              {...toLinkProps('Settings')}
              icon={<Settings size={18} />}
              pages={<NavigationLink {...toLinkProps('Team')} />}
            />
          </SidebarGroup>
        </Sidebar>
      }>
      <Text>{page}</Text>
    </AppShell>
  )
}
