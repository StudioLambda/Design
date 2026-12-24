import { Avatar, Box, Button, Indicator, Stack, Text } from '@studiolambda/design'

export function IndicatorShapes() {
  return (
    <Stack direction="row" gap="large" align="center" justify="center">
      <Indicator count={3} label="3 unread messages">
        <Button>Inbox</Button>
      </Indicator>
      <Indicator count={3} label="3 unread messages">
        <Avatar name="Ana Puig" size="large" />
      </Indicator>
      <Indicator count={3} label="3 notes">
        <Box surface="panel">
          <Text size="small">A card</Text>
        </Box>
      </Indicator>
    </Stack>
  )
}
