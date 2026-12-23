import { useId } from 'react'
import { Button, Dialog } from '@studiolambda/design'

export function DialogPreview() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Delete project
      </Button>
      <Dialog
        id={id}
        title="Delete the project?"
        actions={
          <>
            <Button command="close" commandFor={id}>
              Keep it
            </Button>
            <Button variant="danger" command="close" commandFor={id}>
              Delete
            </Button>
          </>
        }>
        Its pages and drafts go with it. This cannot be undone.
      </Dialog>
    </>
  )
}
