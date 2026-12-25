import { Stack } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'
import { StepperPreview as Example } from 'docs:examples/StepperPreview'

export function StepperPreview() {
  return (
    <Miniature width={560} height={300}>
      <Stack gap="large">
        <Example />
        <Blank lines={2} />
        <Blank block={90} />
      </Stack>
    </Miniature>
  )
}
