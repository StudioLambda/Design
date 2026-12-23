import { Box, Breadcrumbs } from '@studiolambda/design'

const items = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Query', href: '#query' },
  { label: 'Settings', href: '#settings' },
  { label: 'Members' },
]

export function BreadcrumbsNarrow() {
  return (
    <Box size="small">
      <Breadcrumbs items={items} />
    </Box>
  )
}
