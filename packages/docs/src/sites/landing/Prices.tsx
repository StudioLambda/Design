import {
  Box,
  Button,
  CheckList,
  DescriptionItem,
  DescriptionList,
  Grid,
  Heading,
  Section,
  Stack,
} from '@studiolambda/design'
import { Request } from './Request'
import { walks } from './walks'

const euros = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function Prices() {
  return (
    <Section
      id="prices"
      titleSize="title"
      title="What it costs"
      description="For each person. Children under 12 pay half."
      gap="huge">
      <Grid as="ul" columns={{ base: 1, wide: 3 }} gap="huge">
        {walks.map(({ days, name, price, stages, extras, isFirst }) => (
          <Box key={days} as="li" surface="floor" corners="surface" padding="large">
            <Stack gap="large">
              <Heading level={3}>{name}</Heading>
              <DescriptionList variant="stats">
                <DescriptionItem term={`${days} days`}>{euros.format(price)}</DescriptionItem>
              </DescriptionList>
              <Button
                variant={isFirst ? 'solid' : 'soft'}
                command="show-modal"
                commandFor={`request-${days}`}>
                Ask for {name.toLowerCase()}
              </Button>
              <CheckList>
                <li>{stages.length - 1} nights, with meals</li>
                {extras.map((extra) => (
                  <li key={extra}>{extra}</li>
                ))}
              </CheckList>
            </Stack>
          </Box>
        ))}
      </Grid>
      {walks.map((walk) => (
        <Request key={walk.days} id={`request-${walk.days}`} walk={walk} />
      ))}
    </Section>
  )
}
