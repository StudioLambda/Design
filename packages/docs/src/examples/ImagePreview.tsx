import { Image } from '@studiolambda/design'

export function ImagePreview() {
  return (
    <Image
      style={{ width: 420 }}
      src="/hills-1280.jpg"
      srcSet="/hills-640.jpg 640w, /hills-1280.jpg 1280w, /hills-2560.jpg 2560w"
      preview="/hills-32.jpg"
      alt="Three rows of hills under a low sun"
      caption="The hills, from the road."
    />
  )
}
