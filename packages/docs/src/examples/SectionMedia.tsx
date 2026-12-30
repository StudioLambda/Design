import { KeyRound } from 'lucide-react'
import { Avatar, Button, Section, Stack } from '@studiolambda/design'

export function SectionMedia() {
  return (
    <Stack gap="huge">
      <Section
        title="Ana Puig"
        description="ana@example.com"
        media={<Avatar name="Ana Puig" size="large" aria-hidden />}
        actions={<Button>Message</Button>}
      />
      <Section
        align="center"
        title="Set your password"
        description="Choose one for ana@example.com."
        media={<KeyRound size={26} aria-hidden />}
      />
    </Stack>
  )
}
