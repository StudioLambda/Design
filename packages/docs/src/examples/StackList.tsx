import { Stack, Text } from '@studiolambda/design'

export function StackList() {
  return (
    <Stack as="ul" gap="tiny">
      <li>
        <Text>Writing</Text>
      </li>
      <li>
        <Text>Photos</Text>
      </li>
      <li>
        <Text>Projects</Text>
      </li>
    </Stack>
  )
}
