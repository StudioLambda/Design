'use client'

import { ActionButton, ErrorBoundary, RetryButton, Stack, Text } from '@studiolambda/design'

async function fail() {
  throw new Error('This was on purpose')
}

export function ErrorBoundaryPreview() {
  return (
    <ErrorBoundary
      fallback={
        <Stack direction="row" gap="medium">
          <Text>Something went wrong.</Text>
          <RetryButton>Try again</RetryButton>
        </Stack>
      }>
      <ActionButton action={fail}>Cause an error</ActionButton>
    </ErrorBoundary>
  )
}
