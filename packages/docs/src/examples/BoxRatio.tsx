import { Box, Grid, Skeleton } from '@studiolambda/design'

export function BoxRatio() {
  return (
    <Box size="medium">
      <Grid columns={3}>
        <Box ratio="square">
          <Skeleton shape="block" />
        </Box>
        <Box ratio="photo">
          <Skeleton shape="block" />
        </Box>
        <Box ratio="video">
          <Skeleton shape="block" />
        </Box>
      </Grid>
    </Box>
  )
}
