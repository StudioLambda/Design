import { Grid, Image, Lightbox, Section, Stack, Text } from '@studiolambda/design'

const huts = [
  {
    name: 'Refugi de l’Estany',
    text: 'Ten steps from the lake.',
    src: '/lake.svg',
    alt: 'Mountains and their reflection in a lake',
  },
  {
    name: 'Pla d’Avets',
    text: 'In the woods, with the best kitchen.',
    src: '/pines.svg',
    alt: 'Pines in the mist',
  },
  {
    name: 'Cim Blanc',
    text: 'No road, no signal, no other lights.',
    src: '/night.svg',
    alt: 'Mountains by the light of the moon',
  },
]

export function Huts() {
  return (
    <Section id="huts" titleSize="title" title="Where you sleep" gap="huge">
      <Lightbox label="Huts">
        <Grid
          as="ul"
          columns={{ base: 1, medium: 3 }}
          gap={{ base: 'huge', medium: 'medium', wide: 'huge' }}>
          {huts.map(({ name, text, src, alt }) => (
            <li key={name}>
              <Stack gap="medium">
                <a href={src}>
                  <Image src={src} alt={alt} ratio={4 / 5} />
                </a>
                <Text as="div">
                  {name}
                  <Text size="small" tone="soft">
                    {text}
                  </Text>
                </Text>
              </Stack>
            </li>
          ))}
        </Grid>
      </Lightbox>
    </Section>
  )
}
