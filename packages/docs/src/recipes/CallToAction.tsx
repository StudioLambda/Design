import { Box, Button, Section, Stack } from '@studiolambda/design'

export function CallToAction() {
  return (
    <Box surface="floor" corners="surface" padding={{ base: 'large', medium: 'huge' }}>
      <Section
        id="start"
        align="center"
        title="Take in the next repair with Mendry"
        description="Bench is free for as long as you like. No card needed."
        actions={
          <Stack direction="row" gap="small" justify="center">
            <Button variant="solid" href="#start">
              Start free
            </Button>
            <Button href="#pricing">See the plans</Button>
          </Stack>
        }
      />
    </Box>
  )
}
