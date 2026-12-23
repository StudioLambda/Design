'use client'

import { startTransition, use, useState } from 'react'
import { Button, Reveal, Skeleton, Stack, Text } from '@studiolambda/design'

const ready = Promise.resolve('Asynchronous data for any framework.')

function load() {
  return new Promise<string>(function (resolve) {
    setTimeout(() => resolve('Asynchronous data for any framework.'), 1500)
  })
}

function Summary({ text }: { readonly text: Promise<string> }) {
  return <Text>{use(text)}</Text>
}

export function RevealPreview() {
  const [request, setRequest] = useState({ id: 0, text: ready })

  function onClick() {
    startTransition(function () {
      setRequest({ id: request.id + 1, text: load() })
    })
  }

  return (
    <Stack align="center" style={{ width: 300 }}>
      <Reveal
        key={request.id}
        fallback={
          <Text style={{ width: '100%' }}>
            <Skeleton />
          </Text>
        }>
        <Summary text={request.text} />
      </Reveal>
      <Button onClick={onClick}>Load again</Button>
    </Stack>
  )
}
