import { Box, Stack, Switch } from '@studiolambda/design'

export function SwitchSize() {
  return (
    <Box size="small">
      <Stack>
        <Switch size="small" defaultChecked>
          Small
        </Switch>
        <Switch size="medium" defaultChecked>
          Medium
        </Switch>
        <Switch size="large" defaultChecked>
          Large
        </Switch>
      </Stack>
    </Box>
  )
}
