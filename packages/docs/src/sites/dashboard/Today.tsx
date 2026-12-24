import { Box, Button, Grid, Section } from '@studiolambda/design'
import { Beds } from './Beds'
import { type Arrival } from './data'
import { NextArrivals } from './NextArrivals'
import { Nights } from './Nights'
import { Numbers } from './Numbers'
import { Warning } from './Warning'

interface TodayProps {
  readonly arrivals: readonly Arrival[]
  readonly onOpen: (id: string) => void
}

export function Today({ arrivals, onOpen }: TodayProps) {
  const expected = arrivals.filter(({ isHere }) => !isHere)

  return (
    <Section
      level={1}
      titleSize="heading"
      title="Today"
      description="Thursday 17 June"
      gap="huge"
      actions={
        <Button variant="solid" command="show-modal" commandFor="new-booking">
          New booking
        </Button>
      }>
      <Numbers
        expected={expected.length}
        late={expected.filter((arrival) => arrival.isLate).length}
      />
      <Warning />
      <Grid columns={{ base: 1, wide: '2:1' }} gap="huge">
        <Box surface="panel" padding="panel">
          <Nights />
        </Box>
        <Box padding="panel">
          <Beds />
        </Box>
      </Grid>
      <NextArrivals arrivals={expected} onOpen={onOpen} />
    </Section>
  )
}
