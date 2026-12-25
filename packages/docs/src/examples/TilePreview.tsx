import { Box, Heading, Tile } from '@studiolambda/design'

export function TilePreview() {
  return (
    <Box size="small">
      <Tile title="Typeface" description="One family, in three weights." href="/foundation/">
        <Heading level={4} size="title">
          Aa
        </Heading>
      </Tile>
    </Box>
  )
}
