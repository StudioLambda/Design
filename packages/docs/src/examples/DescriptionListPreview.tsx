import { Badge, DescriptionItem, DescriptionList } from '@studiolambda/design'

export function DescriptionListPreview() {
  return (
    <DescriptionList>
      <DescriptionItem term="Plan">Team, for 12 people</DescriptionItem>
      <DescriptionItem term="Renews">1 March 2027</DescriptionItem>
      <DescriptionItem term="State">
        <Badge>Active</Badge>
      </DescriptionItem>
    </DescriptionList>
  )
}
