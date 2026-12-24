import { Avatar, Grid, Item } from '@studiolambda/design'
import { type Keeper } from './data'

interface CrewListProps {
  readonly crew: readonly Keeper[]
  readonly hasHut?: boolean
}

export function CrewList({ crew, hasHut = false }: CrewListProps) {
  return (
    <Grid as="ul" columns={{ base: 1, medium: hasHut ? 2 : 1 }} gap="large">
      {crew.map(({ name, role, hut, until }) => (
        <Item
          key={name}
          as="li"
          flush
          media={<Avatar name={name} aria-hidden />}
          title={name}
          description={hasHut ? `${role}, ${hut}` : `${role}, until ${until}`}
        />
      ))}
    </Grid>
  )
}
