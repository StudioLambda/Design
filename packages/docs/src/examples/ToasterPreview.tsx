'use client'

import { Button, Stack, toast, Toaster } from '@studiolambda/design'

export function ToasterPreview() {
  return (
    <Stack direction="row" gap="small" justify="center">
      <Button onClick={() => toast('Link copied', { status: 'success' })}>Copy link</Button>
      <Button
        onClick={() =>
          toast('Post archived', {
            description: 'Readers cannot see it.',
            action: { label: 'Undo', run: async () => void toast('Post restored') },
          })
        }>
        Archive
      </Button>
      <Toaster />
    </Stack>
  )
}
