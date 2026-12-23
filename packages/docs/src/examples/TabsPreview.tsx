import { Box, Tab, Tabs, TabsList, TabsPanel, Text } from '@studiolambda/design'

export function TabsPreview() {
  return (
    <Box size="small">
      <Tabs defaultValue="usage">
        <TabsList aria-label="Project">
          <Tab value="usage">Usage</Tab>
          <Tab value="members">Members</Tab>
          <Tab value="billing">Billing</Tab>
        </TabsList>
        <TabsPanel value="usage">
          <Text>Nothing used this month.</Text>
        </TabsPanel>
        <TabsPanel value="members">
          <Text>Only you, for now.</Text>
        </TabsPanel>
        <TabsPanel value="billing">
          <Text>There is nothing to pay.</Text>
        </TabsPanel>
      </Tabs>
    </Box>
  )
}
