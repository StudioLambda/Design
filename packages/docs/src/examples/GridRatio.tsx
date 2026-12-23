import { Box, Grid, GridItem, Heading, Stack, Text } from '@studiolambda/design'

export function GridRatio() {
  return (
    <Grid columns={{ base: 1, medium: '1:2' }} gap="large">
      <GridItem sticky>
        <Stack gap="small">
          <Heading level={3}>Billing</Heading>
          <Text tone="soft">What you pay for, and how.</Text>
        </Stack>
      </GridItem>
      <Box surface="panel" padding="huge">
        Nothing to pay this month.
      </Box>
    </Grid>
  )
}
