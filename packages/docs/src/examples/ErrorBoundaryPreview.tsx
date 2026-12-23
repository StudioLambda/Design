'use client'

import { Button, ErrorBoundary, Stack, Text } from '@studiolambda/design'

async function fail() {
  throw new Error('This was on purpose')
}

export function ErrorBoundaryPreview() {
  return (
    <ErrorBoundary
      fallback={
        <Stack direction="row" gap="medium">
          <Text>Something went wrong.</Text>
          <Button command="--retry">Try again</Button>
        </Stack>
      }>
      <Button action={fail}>Cause an error</Button>
    </ErrorBoundary>
  )
}
