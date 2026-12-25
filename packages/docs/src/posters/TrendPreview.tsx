import { DescriptionItem, DescriptionList, Trend } from '@studiolambda/design'

export function TrendPreview() {
  return (
    <DescriptionList variant="stats">
      <DescriptionItem term="Nights">
        1,294 <Trend direction="up">8%</Trend>
      </DescriptionItem>
      <DescriptionItem term="Refunds">
        31 <Trend direction="down">3%</Trend>
      </DescriptionItem>
    </DescriptionList>
  )
}
