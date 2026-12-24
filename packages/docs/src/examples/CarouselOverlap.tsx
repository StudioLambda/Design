'use client'

import { useState } from 'react'
import { Carousel, Image, Lightbox, SegmentedControl, Stack } from '@studiolambda/design'

const series = {
  day: [
    { src: '/coast.svg', alt: 'A beach below a cliff' },
    { src: '/pines.svg', alt: 'Pines in the mist' },
    { src: '/lake.svg', alt: 'Mountains and their reflection in a lake' },
    { src: '/hills.svg', alt: 'Three rows of hills in the morning' },
  ],
  evening: [
    { src: '/dunes.svg', alt: 'Dunes under a pale sun' },
    { src: '/hills.svg', alt: 'Three rows of hills under a low sun' },
    { src: '/night.svg', alt: 'Hills by the light of the moon' },
  ],
}

const options = [
  { value: 'day', label: 'Day' },
  { value: 'evening', label: 'Evening' },
]

export function CarouselOverlap() {
  const [name, setName] = useState('day')

  return (
    <Stack style={{ width: '100%' }}>
      <SegmentedControl
        aria-label="Series"
        options={options}
        value={name}
        onChange={setName}
        style={{ alignSelf: 'center' }}
      />
      <Lightbox key={name} label="Photographs">
        <Carousel label="Photographs" columns={{ base: 1, medium: 3 }} overlap loop interval={3600}>
          {series[name as keyof typeof series].map(({ src, alt }) => (
            <li key={src}>
              <a href={src}>
                <Image src={src} alt={alt} ratio={5 / 7} />
              </a>
            </li>
          ))}
        </Carousel>
      </Lightbox>
    </Stack>
  )
}
