import { DescriptionItem, DescriptionList, Trend } from '@studiolambda/design'

export function DescriptionListLarge() {
  return (
    <DescriptionList variant="stats" size="large">
      <DescriptionItem
        term="Visitors"
        description={
          <>
            <Trend direction="up">12%</Trend> on last week
          </>
        }>
        12,480
      </DescriptionItem>
      <DescriptionItem term="Orders" description="14 to send">
        318
      </DescriptionItem>
      <DescriptionItem term="Refunds" description="All of them paid">
        4
      </DescriptionItem>
    </DescriptionList>
  )
}
