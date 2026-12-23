import { Breadcrumbs } from '@studiolambda/design'

export function BreadcrumbsPreview() {
  return (
    <Breadcrumbs
      items={[
        { label: 'Projects', href: '#projects' },
        { label: 'Query', href: '#query' },
        { label: 'Settings' },
      ]}
    />
  )
}
