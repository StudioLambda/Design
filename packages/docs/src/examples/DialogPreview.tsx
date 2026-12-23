import { useId } from 'react'
import { Button, Dialog } from '@studiolambda/design'

export function DialogPreview() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        House rules
      </Button>
      <Dialog
        id={id}
        title="House rules"
        actions={
          <Button variant="solid" command="close" commandFor={id}>
            Got it
          </Button>
        }>
        Quiet after ten, and the last one to leave waters the plants.
      </Dialog>
    </>
  )
}
