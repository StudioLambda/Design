'use client'

import { useState } from 'react'
import { Button, Grid, Image, Lightbox, Stack } from '@studiolambda/design'

export function LightboxControlled() {
  const [index, setIndex] = useState<number | null>(null)

  return (
    <Stack>
      <Lightbox label="Landscapes" value={index} onChange={setIndex}>
        <Grid columns={2} gap="small">
          <a href="/hills-2560.jpg">
            <Image src="/hills-640.jpg" alt="Three rows of hills under a low sun" />
          </a>
          <a href="/lake.svg">
            <Image src="/lake.svg" alt="Mountains and their reflection in a lake" />
          </a>
        </Grid>
      </Lightbox>
      <Button onClick={() => setIndex(0)}>View them all</Button>
    </Stack>
  )
}
