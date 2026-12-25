import {
  DescriptionItem,
  DescriptionList,
  Grid,
  GridItem,
  Image,
  Section,
} from '@studiolambda/design'

export function Included() {
  return (
    <Grid id="included" columns={{ base: 1, medium: '2:3' }} gap="huge">
      <Image src="/pines.svg" alt="Pines in the mist" ratio={4 / 5} />
      <GridItem>
        <Section
          titleSize="title"
          title="You carry water and a jacket"
          description="The rest goes ahead of you, by van or by mule."
          gap="huge">
          <DescriptionList>
            <DescriptionItem term="Beds">Booked in every hut, with sheets.</DescriptionItem>
            <DescriptionItem term="Food">Dinner, breakfast, and lunch for the way.</DescriptionItem>
            <DescriptionItem term="Your bag">Up to 12 kg, there before you are.</DescriptionItem>
          </DescriptionList>
        </Section>
      </GridItem>
    </Grid>
  )
}
