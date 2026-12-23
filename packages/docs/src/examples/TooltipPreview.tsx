import { useId } from 'react'
import { Button, Tooltip } from '@studiolambda/design'

export function TooltipPreview() {
  const id = useId()

  return (
    <>
      <Button aria-describedby={id}>Archive</Button>
      <Tooltip id={id}>Hides it from the list. You can bring it back.</Tooltip>
    </>
  )
}
