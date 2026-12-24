import { Button, Cover, Image, Section } from '@studiolambda/design'

export function Opening() {
  return (
    <Cover
      ratio={{ base: 3 / 4, medium: 4 / 3, wide: 2 }}
      image={
        <Image
          priority
          src="/hills-2560.jpg"
          srcSet="/hills-640.jpg 640w, /hills-1280.jpg 1280w, /hills-2560.jpg 2560w"
          sizes="100vw"
          preview="/hills-32.jpg"
          alt="Three rows of hills under a low sun"
        />
      }>
      <Section
        level={1}
        titleSize="display"
        title="Walk from hut to hut, with only a day bag"
        description="We book the beds, cook the dinners and move your things."
        actions={
          <Button variant="solid" href="#plan">
            Plan a walk
          </Button>
        }
      />
    </Cover>
  )
}
