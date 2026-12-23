import { Button, Header, HeaderLink } from '@studiolambda/design'

export function HeaderPreview() {
  return (
    <Header brand={<a href="#home">Studio</a>} actions={<Button variant="solid">Sign in</Button>}>
      <HeaderLink href="#work" aria-current="page">
        Work
      </HeaderLink>
      <HeaderLink href="#blog">Blog</HeaderLink>
      <HeaderLink href="#about">About</HeaderLink>
    </Header>
  )
}
