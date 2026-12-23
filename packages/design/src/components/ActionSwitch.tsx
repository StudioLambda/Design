'use client'

import { startTransition, useActionState, useOptimistic, type ChangeEvent } from 'react'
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
   * Saves the new value, inside a transition. Accepts a Server Function.
   * To report a failure beside the switch, catch it and keep `checked` as
   * it was. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <ActionSwitch checked={isPublic} action={savePublic}>Public</ActionSwitch>
   */
  readonly action: (checked: boolean) => void | Promise<void>
}

/**
 * Renders a Switch that saves at once. It moves right away, and goes back
 * if the action settles without a new `checked`. It can be pressed again
 * while it saves: the actions run one after another, in order, so the
 * last press is what stays saved.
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
  // For its queue: with transitions alone, two saves could finish in the wrong order.
  const [, save, isPending] = useActionState(async function (_state: null, next: boolean) {
    await action(next)

    return null
  }, null)

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.checked

    startTransition(function () {
      setOptimisticChecked(next)
      save(next)
    })
  }

  return <Switch {...props} checked={optimisticChecked} aria-busy={isPending} onChange={onChange} />
}
