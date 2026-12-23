import { Heading, Stack } from '@studiolambda/design'

export function HeadingSizes() {
  return (
    <Stack gap="large">
      <Heading level={2} size="display">
        Welcome
      </Heading>
      <Heading level={2} size="title">
        Projects
      </Heading>
      <Heading level={3} size="heading">
        Lambda Query
      </Heading>
      <Heading level={4}>Getting started</Heading>
    </Stack>
  )
}
