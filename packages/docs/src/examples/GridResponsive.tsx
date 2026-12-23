import { Box, Grid, GridItem } from '@studiolambda/design'

export function GridResponsive() {
  return (
    <Grid columns={{ base: 1, medium: 3 }}>
      <GridItem span={{ base: 1, medium: 2 }}>
        <Box surface="panel">Lisbon</Box>
      </GridItem>
      <Box surface="panel">Porto</Box>
      <Box surface="panel">Faro</Box>
      <GridItem span={{ base: 1, medium: 2 }}>
        <Box surface="panel">Braga</Box>
      </GridItem>
    </Grid>
  )
}
