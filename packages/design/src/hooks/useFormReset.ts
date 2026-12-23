'use client'

import { useEffect, useEffectEvent, type RefObject } from 'react'

/**
 * Runs a function when the form around a control is reset, which React
 * also does after a form action. The browser resets native inputs, but
 * not a value that a component keeps in state. A reset that is cancelled
 * does not count.
 *
 * @param reference - An element that contains the input of the control.
 * @param onReset - Puts the first value back.
 *
 * @example
 * useFormReset(rootReference, () => setValue(defaultValue))
 */
export function useFormReset(reference: RefObject<HTMLElement | null>, onReset: () => void) {
  const onFormReset = useEffectEvent(onReset)

  useEffect(
    function () {
      // On the document, so that everything inside had its chance to cancel. A
      // Form does that when it has errors, to keep what was filled in.
      function onDocumentReset(event: Event) {
        const form = reference.current?.querySelector('input')?.form

        if (event.target === form && !event.defaultPrevented) {
          onFormReset()
        }
      }

      document.addEventListener('reset', onDocumentReset)

      return function () {
        document.removeEventListener('reset', onDocumentReset)
      }
    },
    [reference]
  )
}
