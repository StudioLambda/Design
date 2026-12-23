import { Image } from '@studiolambda/design'

export function ImagePreview() {
  return (
    <Image
      style={{ width: 420 }}
      src="/hills.svg"
      alt="Three rows of hills under a low sun"
      caption="The hills, from the road."
    />
  )
}
