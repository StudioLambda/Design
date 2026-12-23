import { Breadcrumbs } from '@studiolambda/design'

const items = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Query', href: '#query' },
  { label: 'Settings', href: '#settings' },
  { label: 'Members' },
]

export function BreadcrumbsNarrow() {
  return (
    <div style={{ width: 272 }}>
      <Breadcrumbs items={items} />
    </div>
  )
}
