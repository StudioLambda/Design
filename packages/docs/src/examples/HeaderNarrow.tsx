import { Box, Button, Header, NavigationLink } from '@studiolambda/design'

export function HeaderNarrow() {
  return (
    <Box size="small">
      <Header brand={<a href="#home">Studio</a>} actions={<Button>Sign in</Button>}>
        <NavigationLink href="#work" aria-current="page">
          Work
        </NavigationLink>
        <NavigationLink href="#open-source">Open source</NavigationLink>
        <NavigationLink href="#blog">Blog</NavigationLink>
        <NavigationLink href="#about">About</NavigationLink>
      </Header>
    </Box>
  )
}
