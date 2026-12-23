'use client'

import { useTransition } from 'react'
import { BusyButton } from 'design:components/BusyButton'
import { type ButtonProps } from 'design:components/Button'

/**
 * Props for the ActionButton component. The click belongs to
 * `action`, so `onClick` is not accepted. With `aria-disabled` the
 * button can take focus but does not run the action.
 *
 * @example
 * const props: ActionButtonProps = { action: async () => {}, children: 'Save' }
 * const view = <ActionButton {...props} />
 */
export interface ActionButtonProps extends Omit<ButtonProps, 'onClick'> {
  /**
   * Runs inside a transition when the button is pressed. The button
   * ignores presses until the promise settles. Accepts a Server
   * Function. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <ActionButton action={save}>Save</ActionButton>
   */
  readonly action: () => Promise<void>
}

/**
 * Renders a button that stays busy until its action settles. It keeps
 * its focus, size and accessible name while busy, and ignores further
 * presses. A spinner covers the label when the action is not immediate.
 *
 * The type is `button`, as in Button. With `submit`, a press runs the
 * action and submits the form, and an ignored press does neither.
 *
 * @param props - Button props and the action to run.
 *
 * @example
 * const view = <ActionButton action={save}>Save</ActionButton>
 */
export function ActionButton({ action, ...props }: ActionButtonProps) {
  const [isPending, startTransition] = useTransition()

  function onClick() {
    startTransition(async function () {
      await action()
    })
  }

  return <BusyButton {...props} isBusy={isPending} onClick={onClick} />
}
