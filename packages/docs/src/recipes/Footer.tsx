import {
  Grid,
  NavigationLink,
  Section,
  Separator,
  SidebarGroup,
  Stack,
  Text,
} from '@studiolambda/design'

const groups = [
  { label: 'Product', links: ['Tickets', 'The board', 'Messages', 'Pricing'] },
  { label: 'Help', links: ['Getting started', 'Printers', 'Status', 'Contact'] },
  { label: 'Company', links: ['About', 'Letters', 'Privacy', 'Terms'] },
]

export function Footer() {
  return (
    <Stack gap="large">
      <Separator />
      <Grid columns={{ base: 1, wide: '1:2' }} gap="large">
        <Section title="Mendry" titleSize="subhead" description="Software for repair shops." />
        <Text as="div" size="small">
          <Grid columns={{ base: 2, medium: 3 }} gap="medium">
            {groups.map(({ label, links }) => (
              <SidebarGroup key={label} label={label}>
                {links.map((link) => (
                  <NavigationLink key={link} href="#top">
                    {link}
                  </NavigationLink>
                ))}
              </SidebarGroup>
            ))}
          </Grid>
        </Text>
      </Grid>
      <Text size="caption" tone="soft">
        © 2026 Mendry. An invented company, for this example.
      </Text>
    </Stack>
  )
}
