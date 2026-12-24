import { Header, NavigationLink, Stack, Text } from '@studiolambda/design'

export function HeaderSticky() {
  return (
    <div style={{ height: 200, overflow: 'auto' }}>
      <Stack style={{ padding: '8px 24px' }}>
        <Header brand={<a href="#home">Studio</a>}>
          <NavigationLink href="#work">Work</NavigationLink>
          <NavigationLink href="#blog" aria-current="page">
            Blog
          </NavigationLink>
        </Header>
        <Text>The bar is part of the page until the page moves behind it.</Text>
        <Text>Glass blurs what is behind, so the links stay readable over any content.</Text>
        <Text>It keeps its place in the page, so nothing starts hidden under it.</Text>
        <Text>Scroll back up and the page is as it was, with the bar at the top.</Text>
      </Stack>
    </div>
  )
}
