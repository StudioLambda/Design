import { useState, type TransitionEvent } from 'react'

/**
 * Keeps something rendered until it has faded out. Its stylesheet does the
 * rest with `data-phase`: `shown` comes in from its `@starting-style`,
 * `leaving` goes to an opacity of 0, and `still` was there from the start,
 * so it does not come in.
 *
 * @param isShown - Whether it should be there.
 * @returns The phase, which is `gone` when there is nothing to render, and
 * the listener that notices the end of the fade.
 *
 * @example
 * const { phase, onTransitionEnd } = usePresence(isOpen)
 */
export function usePresence(isShown: boolean) {
  const [phase, setPhase] = useState<'still' | 'shown' | 'leaving' | 'gone'>(
    isShown ? 'still' : 'gone'
  )
  const isPresent = phase === 'still' || phase === 'shown'

  if (isShown !== isPresent) {
    setPhase(isShown ? 'shown' : 'leaving')
  }

  function onTransitionEnd(event: TransitionEvent) {
    // Not the end of something inside it.
    if (event.target === event.currentTarget && event.propertyName === 'opacity') {
      setPhase((latest) => (latest === 'leaving' ? 'gone' : latest))
    }
  }

  return { phase, onTransitionEnd }
}
