import { useId } from 'react'
import { Button, Popover, Text } from '@studiolambda/design'

export function PopoverPreview() {
  const id = useId()

  return (
    <div>
      <Button popoverTarget={id}>Who can see this?</Button>
      <Popover id={id}>
        <Text size="small">Anyone with the link. It is not listed on your profile.</Text>
      </Popover>
    </div>
  )
}
