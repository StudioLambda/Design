import { type Transition } from 'motion/react'

/**
 * Moves something that the reader follows with their eyes, such as a
 * highlight that slides to another tab. The same spring as
 * `--eds-motion-glide`, for what CSS cannot animate.
 */
export const glide = { type: 'spring', stiffness: 260, damping: 30 } satisfies Transition
