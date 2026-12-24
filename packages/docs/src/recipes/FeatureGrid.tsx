import { Camera, History, MessageSquareCheck, Package, Ticket, WifiOff } from 'lucide-react'
import { Grid, Heading, Section, Stack, Text } from '@studiolambda/design'

const features = [
  {
    title: 'A ticket in a minute',
    text: 'Name, phone, what is wrong. Print the tag and tie it on.',
    Icon: Ticket,
  },
  {
    title: 'Quotes they can accept',
    text: 'Send the price by text. A yes puts the job on the bench.',
    Icon: MessageSquareCheck,
  },
  {
    title: 'Photos on arrival',
    text: 'Keep a picture of every scratch that was there before you.',
    Icon: Camera,
  },
  {
    title: 'History by serial number',
    text: 'See what you did last time, and what it cost.',
    Icon: History,
  },
  {
    title: 'Parts on the job',
    text: 'Add a part to a ticket and it leaves the shelf count.',
    Icon: Package,
  },
  {
    title: 'Works when the line is down',
    text: 'Take tickets offline. They sync when you are back.',
    Icon: WifiOff,
  },
]

export function FeatureGrid() {
  return (
    <Section
      id="tickets"
      title="Built around the ticket"
      description="One ticket follows the thing you are fixing until it leaves the shop."
      gap="huge">
      <Grid as="ul" columns={{ base: 1, medium: 2, wide: 3 }} gap="huge">
        {features.map(({ title, text, Icon }) => (
          <li key={title}>
            <Stack gap="small">
              <Icon size={24} strokeWidth={1.75} />
              <Heading level={3}>{title}</Heading>
              <Text tone="soft">{text}</Text>
            </Stack>
          </li>
        ))}
      </Grid>
    </Section>
  )
}
