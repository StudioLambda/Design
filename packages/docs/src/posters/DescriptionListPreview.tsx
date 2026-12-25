import { Miniature } from 'docs:components/Miniature'
import { DescriptionListPreview as Example } from 'docs:examples/DescriptionListPreview'

export function DescriptionListPreview() {
  return (
    <Miniature width={380} height={110} isBare>
      <Example />
    </Miniature>
  )
}
