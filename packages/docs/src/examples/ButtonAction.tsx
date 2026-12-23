'use client'

import { Button } from '@studiolambda/design'

function publish() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1500)
  })
}

export function ButtonAction() {
  return (
    <Button variant="solid" action={publish}>
      Publish
    </Button>
  )
}
