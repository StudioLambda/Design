import { useId } from 'react'
import { Button, Stack, Text, Tooltip } from '@studiolambda/design'

export function TooltipUnavailable() {
  const id = useId()

  return (
    <Stack gap="small" align="center">
      <Button aria-disabled="true" aria-describedby={id}>
        Publish
      </Button>
      <Text size="small" tone="soft">
        Add a title to publish
      </Text>
      <Tooltip id={id}>The title is what readers see in a search.</Tooltip>
    </Stack>
  )
}
