import { Heading, Stack } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'
import { BreadcrumbsPreview as Example } from 'docs:examples/BreadcrumbsPreview'

export function BreadcrumbsPreview() {
  return (
    <Miniature width={420} height={240}>
      <Stack>
        <Example />
        <Heading level={4} size="subhead">
          Settings
        </Heading>
        <Blank block={50} lines={2} />
      </Stack>
    </Miniature>
  )
}
