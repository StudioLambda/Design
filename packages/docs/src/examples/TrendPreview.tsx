import { Stack, Trend } from '@studiolambda/design'

export function TrendPreview() {
  return (
    <Stack direction="row" gap="large">
      <Trend direction="up">12%</Trend>
      <Trend direction="down">3%</Trend>
    </Stack>
  )
}
