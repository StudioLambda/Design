import { Badge, Box, Button, Grid, Item, Section, Stack, Text } from '@studiolambda/design'

const benches = [
  {
    name: 'Waiting',
    tickets: [
      { title: 'Record player', description: 'Hums on one side', note: 'Quoted' },
      { title: 'Desk lamp', description: 'New switch', note: 'Today' },
    ],
  },
  {
    name: 'On the bench',
    tickets: [
      { title: 'Road bike', description: 'Bottom bracket', note: 'Ines' },
      { title: 'Espresso machine', description: 'Descale and seals', note: 'Tom' },
    ],
  },
  {
    name: 'Ready',
    tickets: [
      { title: 'Wool coat', description: 'Lining, two buttons', note: 'Texted' },
      { title: 'Film camera', description: 'Shutter timing', note: 'Texted' },
    ],
  },
]

export function Hero() {
  return (
    <Section
      level={1}
      titleSize="display"
      align="center"
      gap="huge"
      title="Every repair, from counter to collection"
      description="Mendry keeps the tickets, the parts and the messages of a repair shop on one board."
      actions={
        <Stack direction="row" gap="small" justify="center">
          <Button variant="solid" href="#start">
            Start free
          </Button>
          <Button href="#board">See the board</Button>
        </Stack>
      }>
      <Box surface="floor" corners="surface" padding={{ base: 'medium', medium: 'large' }}>
        <Grid columns={{ base: 1, medium: 3 }} gap="medium">
          {benches.map(({ name, tickets }) => (
            <Stack key={name} gap="small">
              <Text size="small" tone="soft">
                {name}
              </Text>
              {tickets.map(({ title, description, note }) => (
                <Box key={title} surface="panel" padding="tiny">
                  <Item title={title} description={description} actions={<Badge>{note}</Badge>} />
                </Box>
              ))}
            </Stack>
          ))}
        </Grid>
      </Box>
    </Section>
  )
}
