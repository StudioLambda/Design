import { Image } from '@studiolambda/design'

export function ImageFailure() {
  return <Image style={{ width: 320 }} src="/missing.svg" alt="The harbour, early in the morning" />
}
