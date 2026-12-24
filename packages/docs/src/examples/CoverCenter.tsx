import { Button, Cover, Image, Section } from '@studiolambda/design'

export function CoverCenter() {
  return (
    <Cover
      placement="center"
      ratio={{ base: 1, medium: 16 / 9 }}
      image={<Image src="/dunes.svg" alt="" />}>
      <Section
        align="center"
        titleSize="heading"
        title="The first hut opens on 12 June"
        actions={<Button variant="solid">Plan a walk</Button>}
      />
    </Cover>
  )
}
