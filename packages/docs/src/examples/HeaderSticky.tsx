import { Header, HeaderLink, Stack, Text } from '@studiolambda/design'

export function HeaderSticky() {
  return (
    <div style={{ height: 280, overflow: 'auto', paddingInline: 8 }}>
      <Header brand={<a href="#home">Studio</a>}>
        <HeaderLink href="#work">Work</HeaderLink>
        <HeaderLink href="#blog" aria-current="page">
          Blog
        </HeaderLink>
      </Header>
      <Stack gap="medium" style={{ padding: 20 }}>
        <Text>The bar floats above the page, and the page moves behind it.</Text>
        <Text>Glass blurs what is behind, so the links stay readable over any content.</Text>
        <Text>It keeps its place in the page, so nothing starts hidden under it.</Text>
        <Text>Scroll back up and the page is as it was, with the bar at the top.</Text>
      </Stack>
    </div>
  )
}
