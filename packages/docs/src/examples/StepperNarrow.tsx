import { Box, Step, Stepper } from '@studiolambda/design'

export function StepperNarrow() {
  return (
    <Box size="small">
      <Stepper aria-label="Delivery">
        <Step state="done">Pack it</Step>
        <Step state="current">Print the label</Step>
        <Step>Drop it off</Step>
      </Stepper>
    </Box>
  )
}
