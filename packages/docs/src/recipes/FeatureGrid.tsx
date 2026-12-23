import { Grid, Heading, Section, Stack, Text } from '@studiolambda/design'

const features = [
  {
    title: 'A ticket in a minute',
    text: 'Name, phone, what is wrong. Print the tag and tie it on.',
    icon: 'M3 5h12v3a1.5 1.5 0 0 0 0 3v3H3v-3a1.5 1.5 0 0 0 0-3V5Z',
  },
  {
    title: 'Quotes they can accept',
    text: 'Send the price by text. A yes puts the job on the bench.',
    icon: 'M3 4h12v8H8l-3 3v-3H3V4Zm3.5 4 2 2 3.5-3.5',
  },
  {
    title: 'Photos on arrival',
    text: 'Keep a picture of every scratch that was there before you.',
    icon: 'M3 5.5h3L7.5 3.5h3L12 5.5h3v9H3v-9Zm6 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  },
  {
    title: 'History by serial number',
    text: 'See what you did last time, and what it cost.',
    icon: 'M9 3a6 6 0 1 1-6 6M9 6v3.5l2.5 1.5M3 4v5h5',
  },
  {
    title: 'Parts on the job',
    text: 'Add a part to a ticket and it leaves the shelf count.',
    icon: 'M9 2.5 15 6v6l-6 3.5L3 12V6l6-3.5ZM3 6l6 3.5L15 6M9 9.5v6',
  },
  {
    title: 'Works when the line is down',
    text: 'Take tickets offline. They sync when you are back.',
    icon: 'M2.5 7a9.5 9.5 0 0 1 13 0M5 10a6 6 0 0 1 8 0M9 13.5v.01',
  },
]

export function FeatureGrid() {
  return (
    <Section
      id="tickets"
      title="Built around the ticket"
      description="One ticket follows the thing you are fixing until it leaves the shop."
      gap="huge">
      <Grid as="ul" columns={{ base: 1, medium: 2, wide: 3 }} gap={{ base: 'large', wide: 'huge' }}>
        {features.map(({ title, text, icon }) => (
          <li key={title}>
            <Stack gap="small">
              <svg
                width="24"
                height="24"
                viewBox="2.5 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true">
                <path d={icon} />
              </svg>
              <Heading level={3}>{title}</Heading>
              <Text tone="soft">{text}</Text>
            </Stack>
          </li>
        ))}
      </Grid>
    </Section>
  )
}
