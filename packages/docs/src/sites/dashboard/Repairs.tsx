import { Section } from '@studiolambda/design'
import { type Repair } from './data'
import { RepairList } from './RepairList'

interface RepairsProps {
  readonly repairs: readonly Repair[]
  readonly finish: (id: string) => Promise<void>
}

export function Repairs({ repairs, finish }: RepairsProps) {
  return (
    <Section
      level={1}
      titleSize="heading"
      title="Repairs"
      description="What the crew cannot fix alone."
      gap="huge">
      <RepairList repairs={repairs} finish={finish} hasHut />
    </Section>
  )
}
