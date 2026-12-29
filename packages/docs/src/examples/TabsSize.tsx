import { Stack, Tab, Tabs, TabsList, TabsPanel, Text } from '@studiolambda/design'

export function TabsSize() {
  return (
    <Stack>
      <Tabs defaultValue="usage">
        <TabsList size="small" aria-label="Small">
          <Tab value="usage">Usage</Tab>
          <Tab value="members">Members</Tab>
        </TabsList>
        <TabsPanel value="usage">
          <Text>Nothing used this month.</Text>
        </TabsPanel>
        <TabsPanel value="members">
          <Text>Only you, for now.</Text>
        </TabsPanel>
      </Tabs>
      <Tabs defaultValue="usage">
        <TabsList size="medium" aria-label="Medium">
          <Tab value="usage">Usage</Tab>
          <Tab value="members">Members</Tab>
        </TabsList>
        <TabsPanel value="usage">
          <Text>Nothing used this month.</Text>
        </TabsPanel>
        <TabsPanel value="members">
          <Text>Only you, for now.</Text>
        </TabsPanel>
      </Tabs>
      <Tabs defaultValue="usage">
        <TabsList size="large" aria-label="Large">
          <Tab value="usage">Usage</Tab>
          <Tab value="members">Members</Tab>
        </TabsList>
        <TabsPanel value="usage">
          <Text>Nothing used this month.</Text>
        </TabsPanel>
        <TabsPanel value="members">
          <Text>Only you, for now.</Text>
        </TabsPanel>
      </Tabs>
    </Stack>
  )
}
