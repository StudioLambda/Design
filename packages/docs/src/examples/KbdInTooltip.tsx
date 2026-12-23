import { useId } from 'react'
import { Button, Kbd, Tooltip } from '@studiolambda/design'

export function KbdInTooltip() {
  const id = useId()

  return (
    <>
      <Button aria-describedby={id}>Archive</Button>
      <Tooltip id={id}>
        Archive <Kbd>E</Kbd>
      </Tooltip>
    </>
  )
}
