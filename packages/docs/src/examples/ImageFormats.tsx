import { Image } from '@studiolambda/design'

export function ImageFormats() {
  return (
    <Image
      src="/hills-1280.jpg"
      sources={[
        {
          type: 'image/avif',
          srcSet: '/hills-640.avif 640w, /hills-1280.avif 1280w, /hills-2560.avif 2560w',
        },
      ]}
      preview="/hills-32.jpg"
      alt="Hills under a low sun"
      priority
    />
  )
}
