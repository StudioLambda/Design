import { Card, Switch, Tile } from '@studiolambda/design'

export function TileLive() {
  return (
    <Card style={{ width: 360 }}>
      <Tile title="Weekly summary" description="One email every Monday.">
        <Switch aria-label="Weekly summary" defaultChecked />
      </Tile>
    </Card>
  )
}
