import { Button, Cover, Image, Section } from '@studiolambda/design'

export function Closing() {
  return (
    <Cover placement="center" image={<Image src="/lake.svg" alt="" />}>
      <Section
        align="center"
        titleSize="display"
        title="The first hut opens on 12 June"
        description="And the last one closes on 26 September."
        actions={
          <Button variant="solid" href="#plan">
            Plan a walk
          </Button>
        }
      />
    </Cover>
  )
}
