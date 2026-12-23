import { Box, Grid, Image } from '@studiolambda/design'

export function ImageFit() {
  return (
    <Box size="small">
      <Grid columns={2}>
        <Image src="/hills-640.jpg" alt="Hills, cropped to a square" ratio={1} />
        <Image src="/hills-640.jpg" alt="Hills, all of them" ratio={1} fit="contain" />
      </Grid>
    </Box>
  )
}
