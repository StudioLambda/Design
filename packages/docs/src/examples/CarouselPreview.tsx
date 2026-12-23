import { Box, Carousel, Text } from '@studiolambda/design'

const towns = ['Lisbon', 'Porto', 'Faro', 'Braga', 'Coimbra', 'Aveiro']

export function CarouselPreview() {
  return (
    <Box size="medium">
      <Carousel label="Towns" columns={{ base: 1, medium: 2 }}>
        {towns.map((town) => (
          <Box key={town} as="li" surface="fill" ratio="photo">
            <Text>{town}</Text>
          </Box>
        ))}
      </Carousel>
    </Box>
  )
}
