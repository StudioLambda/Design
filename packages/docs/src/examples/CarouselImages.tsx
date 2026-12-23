import { Carousel, Image } from '@studiolambda/design'

export function CarouselImages() {
  return (
    <Carousel label="The hills">
      <li>
        <Image src="/hills.svg" alt="Three rows of hills under a low sun" caption="At seven." />
      </li>
      <li>
        <Image src="/hills.svg" alt="The same hills, an hour later" caption="At eight." />
      </li>
      <li>
        <Image src="/hills.svg" alt="The same hills, at the end" caption="At nine." />
      </li>
    </Carousel>
  )
}
