'use client'

import { Button, Stack, toast, Toaster } from '@studiolambda/design'

function publish(isOnline: boolean) {
  return new Promise<void>(function (resolve, reject) {
    setTimeout(isOnline ? resolve : () => reject(new Error('Offline')), 1500)
  })
}

function show(isOnline: boolean) {
  toast.promise(publish(isOnline), {
    loading: 'Publishing',
    success: 'Post published',
    error: 'Your post was not published. Try again.',
  })
}

export function ToasterPromise() {
  return (
    <Stack direction="row" gap="small" justify="center">
      <Button onClick={() => show(true)}>Publish</Button>
      <Button onClick={() => show(false)}>Publish offline</Button>
      <Toaster />
    </Stack>
  )
}
