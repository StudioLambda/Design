import {
  Avatar,
  Box,
  Grid,
  GridItem,
  Item,
  Link,
  Section,
  Stack,
  Table,
} from '@studiolambda/design'
import { type Arrival, beds, huts, notes, taken } from './data'

interface HutsProps {
  readonly arrivals: readonly Arrival[]
}

export function Huts({ arrivals }: HutsProps) {
  function toExpected(hut: string) {
    return arrivals
      .filter((arrival) => arrival.hut === hut && !arrival.isHere)
      .reduce((total, { people }) => total + people, 0)
  }

  return (
    <Section
      level={1}
      titleSize="heading"
      title="Tonight"
      description={`${beds - taken} of ${beds} beds are free tonight.`}
      gap="huge">
      <Grid columns={{ base: 1, wide: '3:2' }} gap="huge">
        <GridItem>
          <Table caption="Beds">
            <thead>
              <tr>
                <th scope="col">Hut</th>
                <th scope="col" data-numeric>
                  Beds
                </th>
                <th scope="col" data-numeric>
                  Free
                </th>
                <th scope="col" data-numeric>
                  To arrive
                </th>
              </tr>
            </thead>
            <tbody>
              {huts.map(({ id, name, beds, taken }) => (
                <tr key={id}>
                  <th scope="row">
                    <Link href={`#huts/${id}`}>{name}</Link>
                  </th>
                  <td data-numeric>{beds}</td>
                  <td data-numeric>{beds - taken}</td>
                  <td data-numeric>{toExpected(name)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </GridItem>
        <Box padding="surface">
          <Section titleSize="body" title="What they wrote today">
            <Stack as="ul" gap="large">
              {notes.map(({ author, text, time }) => (
                <Item
                  key={time}
                  as="li"
                  flush
                  media={<Avatar size="small" name={author} aria-hidden />}
                  title={author}
                  description={text}
                  actions={<time dateTime={`2027-06-17T${time}`}>{time}</time>}
                />
              ))}
            </Stack>
          </Section>
        </Box>
      </Grid>
    </Section>
  )
}
