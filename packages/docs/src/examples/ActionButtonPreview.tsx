'use client'

import { ActionButton } from '@studiolambda/design'

function publish() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1500)
  })
}

export function ActionButtonPreview() {
  return (
    <ActionButton variant="solid" action={publish}>
      Publish
    </ActionButton>
  )
}
