'use client'

import { useOptimistic, useTransition, type ChangeEvent } from 'react'
import { Switch, type SwitchProps } from 'design:components/Switch'

/**
 * Props for the ActionSwitch component. The change belongs to `action`,
 * so `onChange` and `defaultChecked` are not accepted.
 *
 * @example
 * const props: ActionSwitchProps = { checked: false, action: async () => {}, children: 'Digest' }
 * const view = <ActionSwitch {...props} />
 */
export interface ActionSwitchProps extends Omit<SwitchProps, 'defaultChecked' | 'onChange'> {
  /**
   * The saved value. The action has to lead to a new one, by setting
   * state or by revalidating the data on the server. Otherwise the switch
   * goes back to this one when the action settles.
   *
   * @example
   * const view = <ActionSwitch checked={isPublic} action={savePublic}>Public</ActionSwitch>
   */
  readonly checked: boolean

  /**
   * Saves the new value, inside a transition. The switch cannot change
   * again until the promise settles. Accepts a Server Function.
   * To report a failure beside the switch, catch it and keep `checked` as
   * it was. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <ActionSwitch checked={isPublic} action={savePublic}>Public</ActionSwitch>
   */
  readonly action: (checked: boolean) => Promise<void>
}

/**
 * Renders a Switch that saves at once. It moves right away, and goes back
 * if the action settles without a new `checked`. It ignores presses while
 * it saves, and keeps its focus.
 *
 * @param props - Switch props, the saved value and the action.
 *
 * @example
 * const view = (
 *   <ActionSwitch checked={isPublic} action={savePublic}>
 *     Public profile
 *   </ActionSwitch>
 * )
 */
export function ActionSwitch({ checked, action, ...props }: ActionSwitchProps) {
  const [optimisticChecked, setOptimisticChecked] = useOptimistic(checked)
  const [isPending, startTransition] = useTransition()

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.checked

    // React puts a controlled input back when its change is ignored.
    if (isPending) {
      return
    }

    startTransition(async function () {
      setOptimisticChecked(next)
      await action(next)
    })
  }

  return (
    <Switch
      {...props}
      checked={optimisticChecked}
      aria-busy={isPending}
      aria-disabled={isPending || props['aria-disabled']}
      onChange={onChange}
    />
  )
}
