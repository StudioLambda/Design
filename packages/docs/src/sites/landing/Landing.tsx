import { AppShell, Container, Stack } from '@studiolambda/design'
import { Closing } from './Closing'
import { Footer } from './Footer'
import { Huts } from './Huts'
import { Included } from './Included'
import { Navigation } from './Navigation'
import { Opening } from './Opening'
import { Planner } from './Planner'
import { Prices } from './Prices'
import { Questions } from './Questions'

export function Landing() {
  return (
    <AppShell id="top" gap="huge" navbar={<Navigation />} footer={<Footer />}>
      <Container>
        <Stack gap="section">
          <Opening />
          <Planner />
          <Included />
          <Huts />
          <Prices />
          <Questions />
          <Closing />
        </Stack>
      </Container>
    </AppShell>
  )
}
