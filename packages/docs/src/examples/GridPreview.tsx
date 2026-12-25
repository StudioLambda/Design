import { Box, Grid } from '@studiolambda/design'

export function GridPreview() {
  return (
    <Grid columns="small" gap="small">
      <Box surface="card">Lisbon</Box>
      <Box surface="card">Porto</Box>
      <Box surface="card">Faro</Box>
      <Box surface="card">Braga</Box>
    </Grid>
  )
}
