import { Grid, Image, Lightbox } from '@studiolambda/design'

export function LightboxPreview() {
  return (
    <Lightbox label="Landscapes" style={{ width: 640 }}>
      <Grid columns={3} gap="small">
        <a href="/hills-2560.jpg">
          <Image src="/hills-640.jpg" alt="Three rows of hills under a low sun" ratio={1} />
        </a>
        <a href="/lake.svg">
          <Image src="/lake.svg" alt="Mountains and their reflection in a lake" ratio={1} />
        </a>
        <a href="/dunes.svg">
          <Image src="/dunes.svg" alt="Dunes under a pale sun" ratio={1} />
        </a>
      </Grid>
    </Lightbox>
  )
}
