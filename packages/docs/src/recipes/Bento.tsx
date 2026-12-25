import {
  Badge,
  Box,
  Grid,
  GridItem,
  Item,
  Progress,
  Section,
  Stack,
  Text,
  Tile,
  Timeline,
} from '@studiolambda/design'

export function Bento() {
  return (
    <Section
      id="board"
      title="See the shop at a glance"
      description="The board, the shelf and the phone, all from the same tickets."
      gap="huge">
      <Grid columns={{ base: 1, medium: 2, wide: 3 }} gap="huge">
        <GridItem span={{ base: 1, medium: 2 }}>
          <Tile title="The whole story of a job" description="Who did what, and when.">
            <Box size="medium">
              <Timeline>
                <Item
                  as="li"
                  title="Espresso machine came in"
                  description="Leaks from the group head."
                  actions={<time dateTime="2026-03-02T09:10">Mon 09:10</time>}
                />
                <Item
                  as="li"
                  title="Quote accepted"
                  description="€84, by text."
                  actions={<time dateTime="2026-03-02T11:25">Mon 11:25</time>}
                />
                <Item
                  as="li"
                  title="Ready to collect"
                  actions={<time dateTime="2026-03-04T16:40">Wed 16:40</time>}
                />
              </Timeline>
            </Box>
          </Tile>
        </GridItem>
        <Tile
          id="messages"
          title="A text when it is ready"
          description="Written once, sent for every job.">
          <Box surface="float" size="small">
            <Text size="small">
              Hi Marta, your espresso machine is ready. We are open until 18:30.
            </Text>
          </Box>
        </Tile>
        <Tile title="A fair load" description="Hours booked on each bench today.">
          <Box size="small">
            <Stack gap="large">
              <Stack gap="small">
                <Text size="small">Ines, 6 hours</Text>
                <Progress label="Ines" value={0.8} />
              </Stack>
              <Stack gap="small">
                <Text size="small">Tom, 3 and a half</Text>
                <Progress label="Tom" value={0.45} />
              </Stack>
            </Stack>
          </Box>
        </Tile>
        <GridItem span={{ base: 1, medium: 2 }}>
          <Tile
            id="parts"
            title="Parts before they run out"
            description="The shelf counts itself as you add parts to tickets.">
            <Box size="medium">
              <Stack as="ul" gap="tiny">
                <Item
                  as="li"
                  title="Group head seal, 58 mm"
                  description="Used on 9 jobs this month"
                  actions={<Badge variant="warning">2 left</Badge>}
                />
                <Item
                  as="li"
                  title="Brake cable, 1.6 mm"
                  description="Used on 14 jobs this month"
                  actions={<Badge>31 left</Badge>}
                />
                <Item
                  as="li"
                  title="Belt for turntables"
                  description="On its way, due on Friday"
                  actions={<Badge>Ordered</Badge>}
                />
              </Stack>
            </Box>
          </Tile>
        </GridItem>
      </Grid>
    </Section>
  )
}
