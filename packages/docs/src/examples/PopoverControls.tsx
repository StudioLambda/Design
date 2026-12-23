import { useId } from 'react'
import { Button, Popover, Stack, Text } from '@studiolambda/design'

export function PopoverControls() {
  const id = useId()

  return (
    <div>
      <Button popoverTarget={id}>Share</Button>
      <Popover id={id} role="dialog" aria-label="Share">
        <Stack gap="medium">
          <Text size="small">Anyone with the link can read the post.</Text>
          <Button popoverTarget={id} popoverTargetAction="hide">
            Done
          </Button>
        </Stack>
      </Popover>
    </div>
  )
}
