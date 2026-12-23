'use client'

import { type ChangeEvent, type ComponentProps } from 'react'
import { useSavedValue } from 'design:hooks/useSavedValue'

/**
 * Props of a checkbox that can save itself. Switch and Checkbox extend them.
 */
export interface SavedCheckProps extends ComponentProps<'input'> {
  /**
   * Saves the new value as soon as it changes, inside a transition. The
   * control moves at once, shows a spinner, and cannot change again until
   * the promise settles. Accepts a Server Function.
   *
   * With `checked`, the action has to lead to a new one, by setting state
   * or by revalidating the data on the server. Otherwise the control goes
   * back. To report a failure beside it, catch it and keep `checked` as it
   * was. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <Switch checked={isPublic} action={savePublic}>Public</Switch>
   */
  readonly action?: (checked: boolean) => Promise<void>
}

/**
 * Gives a native checkbox an `action`. Without one, the browser keeps the
 * value as usual.
 *
 * @param props - What the caller passed to the control.
 * @returns The attributes for the native input.
 *
 * @example
 * const input = useSavedCheck({ checked: isPublic, action: savePublic })
 */
export function useSavedCheck({ action, ...props }: SavedCheckProps): ComponentProps<'input'> {
  const { value, change, isPending } = useSavedValue({
    value: props.checked,
    defaultValue: props.defaultChecked ?? false,
    action,
  })

  if (action === undefined) {
    return props
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    if (!isPending) {
      props.onChange?.(event)
      change(event.currentTarget.checked)
    }
  }

  return {
    ...props,
    'defaultChecked': undefined,
    'checked': value,
    'aria-busy': isPending,
    'aria-disabled': isPending || props['aria-disabled'],
    onChange,
  }
}
