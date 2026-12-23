import { Button, Indicator, Stack } from '@studiolambda/design'

export function IndicatorPlacement() {
  return (
    <Stack direction="row" gap="large" justify="center">
      <Indicator placement="top-start" count={2} label="2 comments">
        <Button>Top start</Button>
      </Indicator>
      <Indicator placement="top-end" count={2} label="2 comments">
        <Button>Top end</Button>
      </Indicator>
      <Indicator placement="bottom-start" count={2} label="2 comments">
        <Button>Bottom start</Button>
      </Indicator>
      <Indicator placement="bottom-end" count={2} label="2 comments">
        <Button>Bottom end</Button>
      </Indicator>
    </Stack>
  )
}
