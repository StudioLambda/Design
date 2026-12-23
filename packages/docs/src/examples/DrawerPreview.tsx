import { useId } from 'react'
import { Button, Checkbox, Drawer, Stack } from '@studiolambda/design'

export function DrawerPreview() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Filters
      </Button>
      <Drawer
        id={id}
        title="Filters"
        actions={
          <Button variant="solid" command="close" commandFor={id}>
            Show results
          </Button>
        }>
        <Stack gap="tiny">
          <Checkbox defaultChecked>Open now</Checkbox>
          <Checkbox>Terrace</Checkbox>
          <Checkbox>Step-free access</Checkbox>
        </Stack>
      </Drawer>
    </>
  )
}
