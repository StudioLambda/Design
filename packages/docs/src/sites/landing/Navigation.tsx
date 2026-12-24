import { Header, NavigationLink } from '@studiolambda/design'

const links = [
  { id: 'plan', label: 'Walks' },
  { id: 'huts', label: 'Huts' },
  { id: 'prices', label: 'Prices' },
  { id: 'questions', label: 'Questions' },
]

export function Navigation() {
  return (
    <Header size="large" menu="Menu" brand={<a href="#top">Carena</a>}>
      {links.map(({ id, label }) => (
        <NavigationLink key={id} href={`#${id}`} section={id}>
          {label}
        </NavigationLink>
      ))}
    </Header>
  )
}
