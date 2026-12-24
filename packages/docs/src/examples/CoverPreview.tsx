import { Button, Cover, Image, Section } from '@studiolambda/design'

export function CoverPreview() {
  return (
    <Cover image={<Image src="/coast.svg" alt="A coast in the evening" />}>
      <Section
        titleSize="heading"
        title="The long way round"
        description="Nine days on foot, by the sea."
        actions={<Button variant="solid">Read it</Button>}
        gap="medium"
      />
    </Cover>
  )
}
