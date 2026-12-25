import { Stack } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'
import { HeaderPreview as Example } from 'docs:examples/HeaderPreview'

export function HeaderPreview() {
  return (
    <Miniature width={560} height={320}>
      <Stack gap="large">
        <Example />
        <Blank block={130} lines={3} />
      </Stack>
    </Miniature>
  )
}
