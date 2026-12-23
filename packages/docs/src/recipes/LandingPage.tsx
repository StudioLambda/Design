import { Animate, AppShell, Container, Stack } from '@studiolambda/design'
import { Bento } from './Bento'
import { CallToAction } from './CallToAction'
import { Faq } from './Faq'
import { FeatureGrid } from './FeatureGrid'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Logos } from './Logos'
import { NavigationMenu } from './NavigationMenu'
import { Newsletter } from './Newsletter'
import { PlanComparison } from './PlanComparison'
import { Pricing } from './Pricing'
import { Testimonials } from './Testimonials'

export function LandingPage() {
  return (
    <AppShell
      id="top"
      gap="huge"
      navbar={<NavigationMenu />}
      footer={
        <Container>
          <Footer />
        </Container>
      }>
      <Container>
        <Stack gap="section">
          <Hero />
          <Logos />
          <Animate>
            <FeatureGrid />
          </Animate>
          <Animate>
            <Bento />
          </Animate>
          <Animate>
            <Testimonials />
          </Animate>
          <Animate>
            <Pricing />
          </Animate>
          <Animate>
            <PlanComparison />
          </Animate>
          <Animate>
            <Faq />
          </Animate>
          <Animate>
            <CallToAction />
          </Animate>
          <Animate>
            <Newsletter />
          </Animate>
        </Stack>
      </Container>
    </AppShell>
  )
}
