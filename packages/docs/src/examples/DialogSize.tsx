import { useId } from 'react'
import { Button, Dialog } from '@studiolambda/design'

export function DialogSize() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Leave
      </Button>
      <Dialog
        size="small"
        id={id}
        title="Leave the page?"
        actions={
          <Button command="close" commandFor={id}>
            Stay
          </Button>
        }>
        Your changes are saved.
      </Dialog>
    </>
  )
}
