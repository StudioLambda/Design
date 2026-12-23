import { Avatar, Box, Carousel, Section, Stack, Text } from '@studiolambda/design'

const quotes = [
  {
    name: 'Ingrid Halvorsen',
    shop: 'Halvorsen Cycles',
    text: 'I used to spend Friday phoning people. Now they turn up, because the text told them to.',
  },
  {
    name: 'Joel Ostra',
    shop: 'Ostra Radio',
    text: 'A customer asked what we did to his amplifier in 2023. I read it to him off the ticket.',
  },
  {
    name: 'Tamsin Reed',
    shop: 'Tamsin Strings',
    text: 'My apprentice took in a cello on her second day. She did not need to ask me anything.',
  },
  {
    name: 'Dario Pell',
    shop: 'Pell & Vance',
    text: 'The photo on arrival has ended every argument about a scratch.',
  },
  {
    name: 'Sunniva Nordgren',
    shop: 'Nordgren Sound',
    text: 'We stopped losing screws the week we started tagging the trays.',
  },
]

export function Testimonials() {
  return (
    <Section title="From other benches" description="What shop owners tell us.">
      <Carousel label="Testimonials" columns={{ base: 1, medium: 2, wide: 3 }}>
        {quotes.map(({ name, shop, text }) => (
          <Box key={name} as="li" surface="fill">
            <Stack gap="medium">
              <Stack direction="row" gap="small" wrap={false}>
                <Avatar name={name} aria-hidden />
                <Text as="div" size="small">
                  {name}
                  <Text size="small" tone="soft">
                    {shop}
                  </Text>
                </Text>
              </Stack>
              <Text as="blockquote">{text}</Text>
            </Stack>
          </Box>
        ))}
      </Carousel>
    </Section>
  )
}
