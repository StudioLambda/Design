import { Step, Stepper } from '@studiolambda/design'

export function StepperLinks() {
  return (
    <Stepper aria-label="Set up">
      <Step state="done">
        <a href="#account">Your account</a>
      </Step>
      <Step state="done">
        <a href="#team">Invite the team</a>
      </Step>
      <Step state="current">Connect a calendar</Step>
      <Step>First event</Step>
    </Stepper>
  )
}
