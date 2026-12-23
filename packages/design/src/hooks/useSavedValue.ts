'use client'

import { useOptimistic, useTransition } from 'react'
import { useControlled, type UseControlledOptions } from 'design:hooks/useControlled'

/**
 * Options for the useSavedValue hook.
 *
 * @example
 * const options: UseSavedValueOptions<string> = { value: 'day', defaultValue: 'day', action: save }
 */
export interface UseSavedValueOptions<Value> extends UseControlledOptions<Value> {
  /**
   * Saves each new value, inside a transition. Without it a change is
   * only a change of the value.
   */
  readonly action: ((value: Value) => Promise<void>) | undefined
}

/**
 * Holds a value as useControlled does, and saves it with an action as
 * soon as it changes. It is what `action` means on every control: the new
 * value shows at once, nothing else can be picked until the promise
 * settles, and a value of the caller that did not change comes back.
 *
 * @param options - Those of useControlled, and the action.
 * @returns The value to show, `change` for what the visitor picks,
 *   `setValue` for a change that is not saved, such as the reset of a
 *   form, and whether it is saving.
 *
 * @example
 * const { value, change, isPending } = useSavedValue({ value: name, defaultValue: '', action: rename })
 */
export function useSavedValue<Value>({ action, ...options }: UseSavedValueOptions<Value>) {
  const [currentValue, setValue] = useControlled(options)
  const [value, setShownValue] = useOptimistic(currentValue)
  const [isPending, startTransition] = useTransition()

  function change(next: Value) {
    // React puts a controlled input back when its change is ignored.
    if (isPending) {
      return
    }

    if (action === undefined) {
      setValue(next)

      return
    }

    startTransition(async function () {
      setShownValue(() => next)
      setValue(next)
      await action(next)
    })
  }

  return { value, setValue, change, isPending }
}
