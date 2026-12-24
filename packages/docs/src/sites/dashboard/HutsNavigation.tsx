'use client'

import { type MouseEvent } from 'react'
import { NavigationLink, Sidebar, SidebarGroup } from '@studiolambda/design'
import { huts } from './data'

const pages = [
  { id: 'huts', label: 'Tonight' },
  { id: 'huts/dinners', label: 'Dinners' },
  { id: 'huts/crew', label: 'Crew' },
  { id: 'huts/repairs', label: 'Repairs' },
]

interface HutsNavigationProps {
  readonly view: string
}

export function HutsNavigation({ view }: HutsNavigationProps) {
  // On a phone it is a sheet, which a new page does not close by itself.
  function onClick(event: MouseEvent<HTMLElement>) {
    event.currentTarget.hidePopover()
  }

  function toLink(id: string, label: string) {
    return (
      <NavigationLink key={id} href={`#${id}`} aria-current={id === view ? 'page' : undefined}>
        {label}
      </NavigationLink>
    )
  }

  return (
    <Sidebar label="Huts" onClick={onClick}>
      <SidebarGroup>{pages.map(({ id, label }) => toLink(id, label))}</SidebarGroup>
      <SidebarGroup label="Each hut">
        {huts.map(({ id, name }) => toLink(`huts/${id}`, name))}
      </SidebarGroup>
    </Sidebar>
  )
}
