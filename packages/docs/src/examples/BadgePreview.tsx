import { Badge, Grid } from '@studiolambda/design'

export function BadgePreview() {
  return (
    <Grid columns={3} gap="medium" style={{ justifyItems: 'center' }}>
      <Badge>Draft</Badge>
      <Badge variant="solid">Live</Badge>
      <Badge>Private</Badge>
      <Badge variant="warning">Expiring</Badge>
      <Badge variant="danger">Failed</Badge>
      <Badge variant="solid">New</Badge>
    </Grid>
  )
}
