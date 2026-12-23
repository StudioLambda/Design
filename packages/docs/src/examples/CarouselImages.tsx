import { Carousel, Image } from '@studiolambda/design'

export function CarouselImages() {
  return (
    <Carousel label="The hills">
      <li>
        <Image
          src="/hills-1280.jpg"
          preview="/hills-32.jpg"
          alt="Three rows of hills under a low sun"
          caption="At seven."
        />
      </li>
      <li>
        <Image
          src="/hills-1280.jpg"
          preview="/hills-32.jpg"
          alt="The same hills, an hour later"
          caption="At eight."
        />
      </li>
      <li>
        <Image
          src="/hills-1280.jpg"
          preview="/hills-32.jpg"
          alt="The same hills, at the end"
          caption="At nine."
        />
      </li>
    </Carousel>
  )
}
