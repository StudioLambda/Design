import { Box, Tab, Tabs, TabsList, TabsPanel, Text } from '@studiolambda/design'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function TabsOverflow() {
  return (
    <Box size="small">
      <Tabs defaultValue="Thursday">
        <TabsList aria-label="Opening hours">
          {days.map((day) => (
            <Tab key={day} value={day} disabled={day === 'Sunday'}>
              {day}
            </Tab>
          ))}
        </TabsList>
        {days.map((day) => (
          <TabsPanel key={day} value={day}>
            <Text>{day}, from 9 to 5.</Text>
          </TabsPanel>
        ))}
      </Tabs>
    </Box>
  )
}
