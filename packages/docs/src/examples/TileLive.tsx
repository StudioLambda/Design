import { Box, Switch, Tile } from '@studiolambda/design'

export function TileLive() {
  return (
    <Box surface="panel" size="small">
      <Tile title="Weekly summary" description="One email every Monday.">
        <Switch aria-label="Weekly summary" defaultChecked />
      </Tile>
    </Box>
  )
}
