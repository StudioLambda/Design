import { Box, Grid, GridItem, Heading, Text } from '@studiolambda/design'

export function GridRatio() {
  return (
    <Grid columns={{ base: 1, medium: '1:2' }} gap="large">
      <GridItem sticky>
        <Heading level={3}>Billing</Heading>
        <Text tone="soft">What you pay for, and how.</Text>
      </GridItem>
      <Box surface="panel" padding="huge">
        Nothing to pay this month.
      </Box>
    </Grid>
  )
}
