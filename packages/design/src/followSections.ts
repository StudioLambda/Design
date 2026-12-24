import { glide } from 'design:springs'

/**
 * The part of the screen in which one section hands the fill on to the
 * next: it starts when the top of the next one is this far down, and ends
 * after `handover` more.
 */
const line = 0.75
const handover = 0.4

/**
 * A number that goes to another one on the spring of `glide`.
 */
interface Follower {
  value: number
  speed: number
  target: number
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value))
}

function mix(from: number, to: number, part: number) {
  return from + (to - from) * part
}

/**
 * Finds the box that an element scrolls in, which is the window when none
 * of its parents scrolls.
 */
function findScroller(element: Element) {
  let parent = element.parentElement

  // The navigation itself can scroll sideways, so only the ones around the bar count.
  while (parent !== null && parent !== document.body) {
    if (/auto|scroll/.test(getComputedStyle(parent).overflowY)) {
      return parent
    }

    parent = parent.parentElement
  }

  return undefined
}

/**
 * Moves the fill of a Header over its links while the page scrolls. Each
 * link names its part of the page in `data-section`. Between two links the
 * fill stretches: its front leaves first, and its back catches up. It starts
 * at the link of the current page, and is not there before the first section
 * comes up. It follows on a spring, and goes from link to link at once when
 * the visitor prefers reduced motion.
 *
 * @param navigation - The element around the links.
 * @param fill - The element to move, which is at the start of the links.
 * @returns `read`, to call when the links have changed, and `stop`.
 */
export function followSections(navigation: HTMLElement, fill: HTMLElement) {
  const listeners = new AbortController()
  const { signal } = listeners
  const scroller = findScroller(navigation)
  // Counted in links: 1.5 is halfway between the second and the third.
  const place: Follower = { value: 0, speed: 0, target: 0 }
  const strength: Follower = { value: 0, speed: 0, target: 0 }
  let links: HTMLElement[] = []
  let boxes: { readonly left: number; readonly right: number }[] = []
  let frame = 0
  let lastTime = 0
  let hasRead = false

  function draw() {
    const index = Math.min(links.length - 1, Math.max(0, Math.floor(place.value)))
    const from = boxes[index]!
    const to = boxes[index + 1] ?? from
    const part = clamp(place.value - index)
    const early = 1 - (1 - part) ** 2
    const late = part ** 2
    const isRightwards = to.left >= from.left
    const left = mix(from.left, to.left, isRightwards ? late : early)
    const right = mix(from.right, to.right, isRightwards ? early : late)

    fill.style.translate = `${left}px`
    fill.style.width = `${right - left}px`
    fill.style.opacity = `${clamp(strength.value)}`

    for (const [position, link] of links.entries()) {
      const near = clamp(1 - Math.abs(place.value - position)) * clamp(strength.value)

      link.style.setProperty('--_near', near.toFixed(3))
    }
  }

  function step(time: number) {
    // A frame that comes late does not throw the spring off.
    const seconds = Math.min(32, time - lastTime) / 1000
    let isMoving = false

    lastTime = time

    for (const follower of [place, strength]) {
      const distance = follower.target - follower.value

      follower.speed += (glide.stiffness * distance - glide.damping * follower.speed) * seconds
      follower.value += follower.speed * seconds

      if (Math.abs(distance) < 0.001 && Math.abs(follower.speed) < 0.01) {
        follower.value = follower.target
        follower.speed = 0
      } else {
        isMoving = true
      }
    }

    draw()
    frame = isMoving ? requestAnimationFrame(step) : 0
  }

  function read() {
    links = [...navigation.querySelectorAll<HTMLElement>('li > a')]

    // Most bars have no sections, and nothing to do.
    if (!links.some((link) => link.dataset.section !== undefined)) {
      fill.style.opacity = '0'

      return
    }

    const top = scroller?.getBoundingClientRect().top ?? 0
    const height = scroller?.clientHeight ?? window.innerHeight
    const current = links.findIndex((link) => link.ariaCurrent === 'page')
    let next = Math.max(
      0,
      current < 0 ? links.findIndex((link) => link.dataset.section !== undefined) : current
    )
    let reached = 0

    for (const [index, link] of links.entries()) {
      const section = document.getElementById(link.dataset.section ?? '')

      if (section !== null) {
        const distance = section.getBoundingClientRect().top - top
        const part = clamp((height * line - distance) / (height * handover))

        next = mix(next, index, part)
        reached += part
      }
    }

    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches

    boxes = links.map((link) => ({
      left: link.offsetLeft,
      right: link.offsetLeft + link.offsetWidth,
    }))
    place.target = isCalm ? Math.round(next) : next
    // Halfway to the first section it is already at full strength.
    strength.target = clamp((isCalm ? Math.round(reached) : reached) * 2)

    if (isCalm || !hasRead) {
      hasRead = true
      Object.assign(place, { value: place.target, speed: 0 })
      Object.assign(strength, { value: strength.target, speed: 0 })
    }

    if (frame === 0) {
      lastTime = performance.now()
      frame = requestAnimationFrame(step)
    }
  }

  // Scrolling does not bubble, so that of an element around the page is caught on its way down.
  window.addEventListener('scroll', read, { signal, capture: true, passive: true })
  window.addEventListener('resize', read, { signal })

  return {
    read,

    stop() {
      listeners.abort()
      cancelAnimationFrame(frame)
    },
  }
}
