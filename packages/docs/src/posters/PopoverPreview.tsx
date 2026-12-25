import { Box, Button, Stack, Switch, Text } from '@studiolambda/design'

export function PopoverPreview() {
  return (
    <Stack gap="small" align="center">
      <Button>Share</Button>
      <Box surface="float" style={{ width: 280 }}>
        <Stack>
          <Text size="small">Anyone with the link can see this. It is not on your profile.</Text>
          <Switch defaultChecked>Link is on</Switch>
        </Stack>
      </Box>
    </Stack>
  )
}
