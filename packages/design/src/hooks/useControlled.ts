'use client'

import { useState } from 'react'

/**
 * Options for the useControlled hook.
 *
 * @example
 * const options: UseControlledOptions<string> = { value: undefined, defaultValue: 'day' }
 */
export interface UseControlledOptions<Value> {
  /**
   * The value from the caller. When it is `undefined`, the component
   * keeps its own.
   */
  readonly value: Value | undefined

  /**
   * The first value when the component keeps its own.
   */
  readonly defaultValue: Value

  /**
   * Called with every new value, whoever keeps it.
   */
  readonly onChange?: (value: Value) => void
}

/**
 * Holds a value that either the caller or the component keeps, so one
 * component works in both ways.
 *
 * @param options - The value, its default and the change handler.
 * @returns The current value, and a function that changes it.
 *
 * @example
 * const [value, setValue] = useControlled({ value: props.value, defaultValue: 'day' })
 */
export function useControlled<Value>({
  value,
  defaultValue,
  onChange,
}: UseControlledOptions<Value>) {
  const [ownValue, setOwnValue] = useState(defaultValue)
  const isControlled = value !== undefined

  function setValue(next: Value) {
    if (!isControlled) {
      setOwnValue(next)
    }

    onChange?.(next)
  }

  return [isControlled ? value : ownValue, setValue] as const
}
