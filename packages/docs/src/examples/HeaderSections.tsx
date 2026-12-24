import { Box, Header, Heading, NavigationLink, Stack, Text } from '@studiolambda/design'

const towns = [
  { id: 'girona', name: 'Girona', text: 'A cathedral, a river and four bridges to cross it.' },
  { id: 'olot', name: 'Olot', text: 'Volcanoes, asleep long enough to have a forest on top.' },
  { id: 'cadaques', name: 'Cadaqués', text: 'White houses at the end of a very curved road.' },
]

export function HeaderSections() {
  return (
    <div style={{ height: 320, overflow: 'auto' }}>
      <Box padding="large">
        <Stack gap="section">
          <Stack>
            <Heading level={3}>Three towns</Heading>
            <Text>Scroll down, and the fill goes to each town as it comes up.</Text>
            <Text>It stretches between two of them, and stops when you do.</Text>
          </Stack>
          {towns.map(({ id, name, text }) => (
            <Stack key={id} as="section" id={id}>
              <Heading level={3}>{name}</Heading>
              <Text>{text}</Text>
              <Text>Two days are enough, and three are better.</Text>
            </Stack>
          ))}
        </Stack>
      </Box>
      <Header placement="bottom" label="Towns">
        <NavigationLink href="#start" aria-current="page">
          Start
        </NavigationLink>
        {towns.map(({ id, name }) => (
          <NavigationLink key={id} href={`#${id}`} section={id}>
            {name}
          </NavigationLink>
        ))}
      </Header>
    </div>
  )
}
