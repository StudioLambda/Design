import { Box, Checkbox, Stack } from '@studiolambda/design'

export function CheckboxSize() {
  return (
    <Box size="small">
      <Stack>
        <Checkbox size="small" defaultChecked>
          Small
        </Checkbox>
        <Checkbox size="medium" defaultChecked>
          Medium
        </Checkbox>
        <Checkbox size="large" defaultChecked>
          Large
        </Checkbox>
      </Stack>
    </Box>
  )
}
