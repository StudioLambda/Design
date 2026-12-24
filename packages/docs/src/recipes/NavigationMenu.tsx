import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button, Header, Item, NavigationLink, Popover, Stack } from '@studiolambda/design'

const parts = [
  { title: 'Tickets', description: 'Take a repair in at the counter.', href: '#tickets' },
  { title: 'The board', description: 'See what is on each bench.', href: '#board' },
  { title: 'Messages', description: 'Tell people when it is ready.', href: '#messages' },
  { title: 'Parts', description: 'Know what to order, and when.', href: '#parts' },
]

export function NavigationMenu() {
  const id = useId()

  return (
    <Header
      brand={<a href="#top">Mendry</a>}
      actions={
        <Button variant="solid" href="#start">
          Start free
        </Button>
      }>
      <li>
        <Button variant="bare" popoverTarget={id}>
          Product
          <ChevronDown size={14} />
        </Button>
        <Popover id={id}>
          <Stack as="ul" gap="tiny">
            {parts.map((part) => (
              <Item key={part.href} as="li" {...part} />
            ))}
          </Stack>
        </Popover>
      </li>
      <NavigationLink href="#pricing">Pricing</NavigationLink>
      <NavigationLink href="#questions">Questions</NavigationLink>
    </Header>
  )
}
