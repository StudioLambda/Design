import { DescriptionItem, DescriptionList, Grid, Section, Table, Text } from '@studiolambda/design'
import { CrewList } from './CrewList'
import { type Arrival, crew, type Hut, type Repair } from './data'
import { DetailsButton } from './DetailsButton'
import { RepairList } from './RepairList'

interface HutDetailsProps {
  readonly hut: Hut
  readonly arrivals: readonly Arrival[]
  readonly repairs: readonly Repair[]
  readonly finish: (id: string) => Promise<void>
  readonly onOpen: (id: string) => void
}

export function HutDetails({ hut, arrivals, repairs, finish, onOpen }: HutDetailsProps) {
  const expected = arrivals
    .filter((arrival) => arrival.hut === hut.name && !arrival.isHere)
    .toSorted((one, other) => one.due.localeCompare(other.due))

  const free = hut.beds - hut.taken
  const [first] = expected

  return (
    <Section
      level={1}
      titleSize="heading"
      title={hut.name}
      description={`${hut.dinner} for dinner.`}
      gap="huge">
      <DescriptionList variant="stats" size="large">
        <DescriptionItem term="Beds" description={`${hut.taken} taken tonight`}>
          {hut.beds}
        </DescriptionItem>
        <DescriptionItem
          term="Free tonight"
          description={free === 0 ? 'No room for walk-ins' : 'Room for walk-ins'}>
          {free}
        </DescriptionItem>
        <DescriptionItem
          term="Still to arrive"
          description={first === undefined ? 'Everyone is here' : `The first at ${first.due}`}>
          {expected.reduce((total, { people }) => total + people, 0)}
        </DescriptionItem>
      </DescriptionList>

      {expected.length === 0 ? (
        <Text tone="soft">Nobody else is on the way tonight.</Text>
      ) : (
        <Table caption="On the way">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" data-numeric>
                People
              </th>
              <th scope="col" data-numeric>
                Due
              </th>
              <th scope="col" aria-label="Details" />
            </tr>
          </thead>
          <tbody>
            {expected.map((arrival) => (
              <tr key={arrival.id}>
                <th scope="row">{arrival.name}</th>
                <td data-numeric>{arrival.people}</td>
                <td data-numeric>{arrival.due}</td>
                <td data-numeric>
                  <DetailsButton arrival={arrival} onOpen={onOpen} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      <Grid columns={{ base: 1, medium: 2 }} gap="huge">
        <Section titleSize="body" title="Crew">
          <CrewList crew={crew.filter((keeper) => keeper.hut === hut.name)} />
        </Section>

        <Section titleSize="body" title="Repairs">
          <RepairList
            repairs={repairs.filter((repair) => repair.hut === hut.name)}
            finish={finish}
          />
        </Section>
      </Grid>
    </Section>
  )
}
