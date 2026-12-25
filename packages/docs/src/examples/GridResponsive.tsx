import { Box, Grid, GridItem } from '@studiolambda/design'

export function GridResponsive() {
  return (
    <Grid columns={{ base: 1, medium: 3 }}>
      <GridItem span={{ base: 1, medium: 2 }}>
        <Box surface="card">Lisbon</Box>
      </GridItem>
      <Box surface="card">Porto</Box>
      <Box surface="card">Faro</Box>
      <GridItem span={{ base: 1, medium: 2 }}>
        <Box surface="card">Braga</Box>
      </GridItem>
    </Grid>
  )
}
