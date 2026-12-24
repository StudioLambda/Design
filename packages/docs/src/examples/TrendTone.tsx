import { DescriptionItem, DescriptionList, Trend } from '@studiolambda/design'

export function TrendTone() {
  return (
    <DescriptionList variant="stats">
      <DescriptionItem term="Costs">
        €3,120
        <Trend direction="down" tone="success">
          8%
        </Trend>
      </DescriptionItem>
      <DescriptionItem term="Refunds">
        24
        <Trend direction="up" tone="danger">
          5%
        </Trend>
      </DescriptionItem>
      <DescriptionItem term="Average stay">
        2.4
        <Trend direction="up" tone="ink">
          1%
        </Trend>
      </DescriptionItem>
    </DescriptionList>
  )
}
