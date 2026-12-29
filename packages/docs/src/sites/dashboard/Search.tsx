import { CommandPalette } from '@studiolambda/design'
import { huts } from './data'

const pages = [
  { label: 'Today', href: '#today' },
  { label: 'Arrivals', href: '#arrivals' },
  { label: 'Dinners', href: '#dinners' },
  { label: 'Crew', href: '#crew' },
  { label: 'Repairs', href: '#repairs' },
]

export function Search() {
  return (
    <CommandPalette
      id="search"
      title="Search"
      searchLabel="Search all pages"
      emptyLabel="No page has that name"
      shortcut="k"
      groups={[
        { title: 'Pages', commands: pages },
        {
          title: 'Huts',
          commands: [
            { label: 'All huts', href: '#huts' },
            ...huts.map(({ id, name }) => ({ label: name, href: `#huts/${id}` })),
          ],
        },
      ]}
    />
  )
}
