import { Button, Header, NavigationLink } from '@studiolambda/design'

export function HeaderPreview() {
  return (
    <Header brand={<a href="#home">Studio</a>} actions={<Button variant="solid">Sign in</Button>}>
      <NavigationLink href="#work" aria-current="page">
        Work
      </NavigationLink>
      <NavigationLink href="#blog">Blog</NavigationLink>
      <NavigationLink href="#about">About</NavigationLink>
    </Header>
  )
}
