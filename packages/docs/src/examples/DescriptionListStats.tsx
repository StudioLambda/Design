import { DescriptionItem, DescriptionList, Trend } from '@studiolambda/design'

export function DescriptionListStats() {
  return (
    <DescriptionList variant="stats">
      <DescriptionItem term="Visitors">
        12,480
        <Trend direction="up">12%</Trend>
      </DescriptionItem>
      <DescriptionItem term="Orders">
        318
        <Trend direction="down">3%</Trend>
      </DescriptionItem>
      <DescriptionItem term="Refunds">4</DescriptionItem>
    </DescriptionList>
  )
}
