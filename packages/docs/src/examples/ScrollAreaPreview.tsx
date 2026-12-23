import { Box, ScrollArea, Stack, Text } from '@studiolambda/design'

export function ScrollAreaPreview() {
  return (
    <Box size="small">
      <ScrollArea label="About the bar" size="small">
        <Stack>
          <Text>The bar floats above the page, and the page moves behind it.</Text>
          <Text>Glass blurs what is behind, so the links stay readable over any content.</Text>
          <Text>It keeps its place in the page, so nothing starts hidden under it.</Text>
          <Text>On a phone it is as wide as the screen, less a small margin on each side.</Text>
          <Text>Scroll back up and the page is as it was, with the bar at the top.</Text>
        </Stack>
      </ScrollArea>
    </Box>
  )
}
