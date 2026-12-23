'use client'

import { Button, ErrorBoundary, Stack, Text } from '@studiolambda/design'

function publish() {
  return new Promise<void>(function (_resolve, reject) {
    setTimeout(() => reject(new Error('The server did not answer')), 1500)
  })
}

export function ButtonFailure() {
  return (
    <ErrorBoundary
      fallback={
        <Stack direction="row" gap="medium">
          <Text>Your post was not published.</Text>
          <Button command="--retry">Go back</Button>
        </Stack>
      }>
      <Button action={publish}>Publish</Button>
    </ErrorBoundary>
  )
}
