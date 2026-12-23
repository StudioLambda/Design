import { Badge, Box, ScrollArea, Stack } from '@studiolambda/design'

const towns = [
  'Lisbon',
  'Porto',
  'Faro',
  'Braga',
  'Coimbra',
  'Aveiro',
  'Évora',
  'Setúbal',
  'Sintra',
]

export function ScrollAreaRow() {
  return (
    <Box size="small">
      <ScrollArea label="Towns" direction="row">
        <Stack direction="row" wrap={false} gap="small">
          {towns.map((town) => (
            <Badge key={town}>{town}</Badge>
          ))}
        </Stack>
      </ScrollArea>
    </Box>
  )
}
