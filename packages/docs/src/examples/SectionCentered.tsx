import { Button, Section } from '@studiolambda/design'

export function SectionCentered() {
  return (
    <Section
      titleSize="display"
      align="center"
      title="Your photographs, in order"
      description="Upload a folder and find any picture by its place or its date."
      actions={<Button variant="solid">Start free</Button>}
    />
  )
}
