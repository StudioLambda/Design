import { Indicator, Tab, Tabs, TabsList, TabsPanel, Text } from '@studiolambda/design'

export function IndicatorText() {
  return (
    <Tabs defaultValue="inbox">
      <TabsList aria-label="Mail">
        <Tab value="inbox">
          <Indicator count={12} label="12 unread messages">
            Inbox
          </Indicator>
        </Tab>
        <Tab value="drafts">
          <Indicator label="Changes not saved">Drafts</Indicator>
        </Tab>
        <Tab value="sent">Sent</Tab>
      </TabsList>
      <TabsPanel value="inbox">
        <Text>Twelve messages are waiting.</Text>
      </TabsPanel>
      <TabsPanel value="drafts">
        <Text>One draft has changes.</Text>
      </TabsPanel>
      <TabsPanel value="sent">
        <Text>Nothing sent today.</Text>
      </TabsPanel>
    </Tabs>
  )
}
