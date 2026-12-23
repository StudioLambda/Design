import { Alert, Button } from '@studiolambda/design'

export function AlertActions() {
  return (
    <Alert status="error" title="Payment failed" actions={<Button>Update the card</Button>}>
      Your card expired in November.
    </Alert>
  )
}
