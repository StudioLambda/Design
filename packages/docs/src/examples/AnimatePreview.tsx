import { Animate, Box, Item, ScrollArea, Stack } from '@studiolambda/design'

const towns = ['Lisbon', 'Porto', 'Faro', 'Braga', 'Coimbra', 'Aveiro', 'Sintra', 'Setúbal']

export function AnimatePreview() {
  return (
    <Box size="small">
      <ScrollArea label="Towns" size="small">
        <Stack as="ul" gap="small">
          {towns.map((town) => (
            <Animate key={town} as="li">
              <Box surface="card" padding="small">
                <Item title={town} />
              </Box>
            </Animate>
          ))}
        </Stack>
      </ScrollArea>
    </Box>
  )
}
