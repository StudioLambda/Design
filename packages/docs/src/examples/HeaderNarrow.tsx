import { Button, Header, HeaderLink } from '@studiolambda/design'

export function HeaderNarrow() {
  return (
    <div style={{ width: 272 }}>
      <Header brand={<a href="#home">Studio</a>} actions={<Button>Sign in</Button>}>
        <HeaderLink href="#work" aria-current="page">
          Work
        </HeaderLink>
        <HeaderLink href="#open-source">Open source</HeaderLink>
        <HeaderLink href="#blog">Blog</HeaderLink>
        <HeaderLink href="#about">About</HeaderLink>
      </Header>
    </div>
  )
}
