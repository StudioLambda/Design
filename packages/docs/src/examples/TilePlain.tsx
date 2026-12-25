import { Button, Grid, Tile } from '@studiolambda/design'

export function TilePlain() {
  return (
    <Grid columns={2} gap="large">
      <Tile surface="none" title="Solid" description="The main action.">
        <Button variant="solid">Save</Button>
      </Tile>
      <Tile surface="none" title="Soft" description="Any other action.">
        <Button>Cancel</Button>
      </Tile>
    </Grid>
  )
}
