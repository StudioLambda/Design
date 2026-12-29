'use client'

import { useRef } from 'react'
import {
  BedDouble,
  CalendarDays,
  Mountain,
  Search as SearchIcon,
  Soup,
  Users,
  Wrench,
} from 'lucide-react'
import {
  Avatar,
  Indicator,
  Menu,
  MenuItem,
  NavigationLink,
  Sidebar,
  SidebarButton,
  SidebarGroup,
} from '@studiolambda/design'
import { huts } from './data'

interface NavigationProps {
  readonly view: string
  readonly late: number
}

export function Navigation({ view, late }: NavigationProps) {
  const sidebar = useRef<HTMLElement>(null)

  function toLinkProps(id: string) {
    return {
      'href': `#${id}`,
      'aria-current': id === view ? ('page' as const) : undefined,
      // On a phone it is a sheet, which a new page does not close by itself.
      'onClick': () => sidebar.current?.hidePopover(),
    }
  }

  return (
    <Sidebar
      ref={sidebar}
      brand={<a href="#today">Carena</a>}
      actions={
        <SidebarButton icon={<SearchIcon size={18} />} command="show-modal" commandFor="search">
          Search
        </SidebarButton>
      }
      footer={
        <>
          <SidebarButton
            icon={<Avatar size="small" name="Ana Puig" src="/portrait.svg" aria-hidden />}
            popoverTarget="account"
            aria-haspopup="menu">
            Ana Puig
          </SidebarButton>
          <Menu id="account" label="Your account">
            <MenuItem href="/examples/landing/">See the site</MenuItem>
            <MenuItem href="/examples/dashboard/code/">See the code</MenuItem>
          </Menu>
        </>
      }>
      <SidebarGroup>
        <NavigationLink {...toLinkProps('today')} icon={<Mountain size={18} />}>
          Today
        </NavigationLink>
        <NavigationLink {...toLinkProps('arrivals')} icon={<CalendarDays size={18} />}>
          <Indicator count={late} label={`${late} late`}>
            Arrivals
          </Indicator>
        </NavigationLink>
        {/* It has pages inside, so the sheet stays to choose one. */}
        <NavigationLink
          {...toLinkProps('huts')}
          onClick={undefined}
          icon={<BedDouble size={18} />}
          pages={huts.map(({ id, name }) => (
            <NavigationLink key={id} {...toLinkProps(`huts/${id}`)}>
              {name}
            </NavigationLink>
          ))}>
          Huts
        </NavigationLink>
      </SidebarGroup>
      <SidebarGroup label="Every hut">
        <NavigationLink {...toLinkProps('dinners')} icon={<Soup size={18} />}>
          Dinners
        </NavigationLink>
        <NavigationLink {...toLinkProps('crew')} icon={<Users size={18} />}>
          Crew
        </NavigationLink>
        <NavigationLink {...toLinkProps('repairs')} icon={<Wrench size={18} />}>
          Repairs
        </NavigationLink>
      </SidebarGroup>
    </Sidebar>
  )
}
