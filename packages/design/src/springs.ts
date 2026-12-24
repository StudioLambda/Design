import { type Transition } from 'motion/react'

/**
 * Moves something that the reader follows with their eyes, such as a
 * highlight that slides to another tab. The same spring as
 * `--λ-motion-glide`, for the components that use `motion`.
 */
export const glide = { type: 'spring', stiffness: 260, damping: 30 } satisfies Transition

/**
 * How long that spring takes to settle, in milliseconds.
 */
export const glideDuration = 500

/**
 * How many steps it is written in, one for each frame at 60 a second.
 */
const steps = 30

/**
 * Follows that spring without `motion`, for the animations of the browser.
 *
 * @param distance - How far something is from where it goes.
 * @param speed - How fast that distance changes already, in one second.
 * Something that turns around keeps its speed. Defaults to 0.
 * @returns The distance that is left at each step, down to 0.
 *
 * @example
 * const distances = toGlide(120)
 */
export function toGlide(distance: number, speed = 0) {
  const decay = glide.damping / 2
  const frequency = Math.sqrt(glide.stiffness - decay ** 2)
  const swing = (speed + decay * distance) / frequency

  return Array.from({ length: steps + 1 }, function (_, step) {
    const time = (step / steps) * (glideDuration / 1000)
    const angle = frequency * time

    return step === steps
      ? 0
      : Math.exp(-decay * time) * (distance * Math.cos(angle) + swing * Math.sin(angle))
  })
}

/**
 * That spring as the timing of an animation of the browser.
 *
 * @example
 * element.animate({ translate: ['24px', '0px'] }, glideTiming)
 */
export const glideTiming = {
  duration: glideDuration,
  easing: `linear(${toGlide(1).map((distance) => (1 - distance).toFixed(4))})`,
} satisfies KeyframeAnimationOptions
