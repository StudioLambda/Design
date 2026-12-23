import { Grid, GridItem, Image, Lightbox } from '@studiolambda/design'

export function GridRows() {
  return (
    <Lightbox label="Landscapes">
      <Grid columns={{ base: 2, medium: 4 }} gap="none">
        <GridItem span={2} rowSpan={2}>
          <a href="/lake.svg">
            <Image src="/lake.svg" alt="Mountains and their reflection in a lake" ratio={1} />
          </a>
        </GridItem>
        <a href="/dunes.svg">
          <Image src="/dunes.svg" alt="Dunes under a pale sun" ratio={1} />
        </a>
        <a href="/night.svg">
          <Image src="/night.svg" alt="Hills by the light of the moon" ratio={1} />
        </a>
        <a href="/pines.svg">
          <Image src="/pines.svg" alt="Pines in the mist" ratio={1} />
        </a>
        <a href="/hills-2560.jpg">
          <Image src="/hills-640.jpg" alt="Three rows of hills under a low sun" ratio={1} />
        </a>
      </Grid>
    </Lightbox>
  )
}
