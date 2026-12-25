import { Box, Breadcrumbs, Button, Section, Stack, Text } from '@studiolambda/design'

export function SectionPage() {
  return (
    <Stack>
      <Breadcrumbs items={[{ label: 'Projects', href: '#projects' }, { label: 'Query' }]} />
      <Section level={1} title="Query" actions={<Button>Edit</Button>} gap="huge">
        <Section title="About" gap="medium">
          <Text>Asynchronous data for any framework.</Text>
        </Section>
        <Section title="Members" gap="medium">
          <Box surface="card">
            <Text>Ada Lovelace</Text>
          </Box>
        </Section>
      </Section>
    </Stack>
  )
}
