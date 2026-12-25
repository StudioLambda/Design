import { Box, Button, Item } from '@studiolambda/design'

export function ToasterPreview() {
  return (
    <Box surface="float" padding="small" style={{ width: 310 }}>
      <Item
        title="Post archived"
        description="Readers cannot see it."
        actions={<Button size="small">Undo</Button>}
      />
    </Box>
  )
}
