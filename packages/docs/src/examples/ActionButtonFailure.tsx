'use client'

import { ActionButton, ErrorBoundary, RetryButton, Stack, Text } from '@studiolambda/design'

function publish() {
  return new Promise<void>(function (_resolve, reject) {
    setTimeout(() => reject(new Error('The server did not answer')), 1500)
  })
}

export function ActionButtonFailure() {
  return (
    <ErrorBoundary
      fallback={
        <Stack direction="row" gap="medium">
          <Text>Your post was not published.</Text>
          <RetryButton>Go back</RetryButton>
        </Stack>
      }>
      <ActionButton action={publish}>Publish</ActionButton>
    </ErrorBoundary>
  )
}
