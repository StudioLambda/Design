'use client'

import { use, useState } from 'react'
import { Box, Button, ErrorBoundary, Reveal, Skeleton, Stack, Text } from '@studiolambda/design'

function load(isOnline: boolean) {
  return new Promise<string>(function (resolve, reject) {
    setTimeout(() => (isOnline ? resolve('Dry all day.') : reject(new Error('Offline'))), 1000)
  })
}

function Forecast({ request }: { readonly request: Promise<string> }) {
  return <Text>{use(request)}</Text>
}

export function ErrorBoundaryRequest() {
  const [request, setRequest] = useState<Promise<string>>()

  return (
    <Box size="small">
      <Stack>
        <Button onClick={() => setRequest(request ? undefined : load(false))}>
          {request ? 'Hide the forecast' : 'Show the forecast'}
        </Button>
        {request && (
          <ErrorBoundary
            fallback={
              <Stack align="start" gap="small">
                <Text>The forecast did not load.</Text>
                <Button action={async () => setRequest(load(true))} command="--retry">
                  Try again
                </Button>
              </Stack>
            }>
            <Reveal
              fallback={
                <Text>
                  <Skeleton />
                </Text>
              }>
              <Forecast request={request} />
            </Reveal>
          </ErrorBoundary>
        )}
      </Stack>
    </Box>
  )
}
