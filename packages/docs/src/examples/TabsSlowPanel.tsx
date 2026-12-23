'use client'

import { use, useState } from 'react'
import { Box, Tab, Tabs, TabsList, TabsPanel, Text } from '@studiolambda/design'

function load() {
  return new Promise<string>(function (resolve) {
    setTimeout(() => resolve('Everything is up to date.'), 1500)
  })
}

function History({ request }: { readonly request: Promise<string> }) {
  return <Text>{use(request)}</Text>
}

export function TabsSlowPanel() {
  const [request, setRequest] = useState<Promise<string>>()

  function onChange(tab: string) {
    if (tab === 'history') {
      setRequest(load())
    }
  }

  return (
    <Box size="small">
      <Tabs defaultValue="notes" onChange={onChange}>
        <TabsList aria-label="Document">
          <Tab value="notes">Notes</Tab>
          <Tab value="history">History</Tab>
        </TabsList>
        <TabsPanel value="notes">
          <Text>This stays until the history is ready.</Text>
        </TabsPanel>
        <TabsPanel value="history">{request && <History request={request} />}</TabsPanel>
      </Tabs>
    </Box>
  )
}
