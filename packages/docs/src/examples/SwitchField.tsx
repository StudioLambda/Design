import { Field, Switch } from '@studiolambda/design'

export function SwitchField() {
  return (
    <Field name="digest" error="Not saved. Try again.">
      <Switch hint="One email every Monday.">Weekly summary</Switch>
    </Field>
  )
}
