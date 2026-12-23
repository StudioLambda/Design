import { Card, Heading, Tile } from '@studiolambda/design'

export function TilePreview() {
  return (
    <Card style={{ width: 360 }}>
      <Tile title="Typeface" description="One family, in three weights." href="/foundation/">
        <Heading level={4} size="title">
          Aa
        </Heading>
      </Tile>
    </Card>
  )
}
