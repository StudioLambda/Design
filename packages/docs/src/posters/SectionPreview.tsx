import { Avatar, Box, Button, Item, Section, Stack } from '@studiolambda/design'
import { Miniature } from 'docs:components/Miniature'

export function SectionPreview() {
  return (
    <Miniature width={480} height={310}>
      <Section
        level={4}
        title="Members"
        description="Who can see this project."
        gap="medium"
        actions={<Button variant="solid">Invite</Button>}>
        <Box surface="card" padding="medium">
          <Stack as="ul" gap="tiny">
            <Item
              as="li"
              media={<Avatar name="Ana Puig" src="/portrait.svg" aria-hidden />}
              title="Ana Puig"
              description="Owner"
            />
            <Item
              as="li"
              media={<Avatar name="Marc Vila" aria-hidden />}
              title="Marc Vila"
              description="Can edit"
            />
          </Stack>
        </Box>
      </Section>
    </Miniature>
  )
}
