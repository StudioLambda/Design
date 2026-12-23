import { Box, Button, Section, Text } from '@studiolambda/design'

export function SectionPreview() {
  return (
    <Section
      title="Members"
      description="Who can see this project."
      actions={<Button variant="solid">Invite</Button>}>
      <Box surface="panel">
        <Text>Ada Lovelace</Text>
      </Box>
    </Section>
  )
}
