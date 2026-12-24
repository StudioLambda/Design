import { Section } from '@studiolambda/design'
import { CrewList } from './CrewList'
import { crew } from './data'

export function Crew() {
  return (
    <Section
      level={1}
      titleSize="heading"
      title="Crew"
      description={`${crew.length} people are up there this week.`}
      gap="huge">
      <CrewList crew={crew} hasHut />
    </Section>
  )
}
