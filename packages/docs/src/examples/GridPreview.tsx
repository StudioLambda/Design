import { Box, Grid } from '@studiolambda/design'

export function GridPreview() {
  return (
    <Grid columns="small" gap="small">
      <Box surface="panel">Lisbon</Box>
      <Box surface="panel">Porto</Box>
      <Box surface="panel">Faro</Box>
      <Box surface="panel">Braga</Box>
    </Grid>
  )
}
