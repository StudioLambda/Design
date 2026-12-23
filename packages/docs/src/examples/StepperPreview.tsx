import { Step, Stepper } from '@studiolambda/design'

export function StepperPreview() {
  return (
    <Stepper aria-label="Checkout">
      <Step state="done">Cart</Step>
      <Step state="current">Address</Step>
      <Step>Payment</Step>
    </Stepper>
  )
}
