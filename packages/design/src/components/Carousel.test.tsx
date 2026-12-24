import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Carousel } from 'design:components/Carousel'
import { mount } from 'design:test-helpers'

/**
 * Puts the slides side by side on screen, which happy-dom does not do, and
 * watches where the row is sent.
 */
function layOut(container: HTMLElement) {
  const region = container.querySelector('[role="region"]')!
  const scrollBy = vi.fn<() => void>()

  container.firstElementChild!.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
  region.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
  region.scrollBy = scrollBy

  for (const [index, slide] of container.querySelectorAll('li').entries()) {
    slide.getBoundingClientRect = () => new DOMRect(index * 100, 0, 100, 100)
  }

  // It reads the places as it scrolls.
  act(() => void region.dispatchEvent(new Event('scroll')))

  return scrollBy
}

describe('Carousel', function () {
  it('moves on by itself until it is paused', function ({ expect, onTestFinished }) {
    vi.useFakeTimers()
    onTestFinished(() => void vi.useRealTimers())

    const container = mount(
      <Carousel label="Towns" interval={1000}>
        <li>Lisbon</li>
        <li>Porto</li>
      </Carousel>,
      { onTestFinished }
    )
    const scrollBy = layOut(container)

    vi.advanceTimersByTime(1000)
    expect(scrollBy).toHaveBeenCalledTimes(1)

    act(function () {
      container.querySelector<HTMLButtonElement>('[aria-label="Pause"]')?.click()
    })

    vi.advanceTimersByTime(5000)
    expect(scrollBy).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[aria-label="Play"]')).not.toBe(null)
  })

  it('stays where the visitor moved it', function ({ expect, onTestFinished }) {
    vi.useFakeTimers()
    onTestFinished(() => void vi.useRealTimers())

    const container = mount(
      <Carousel label="Towns" interval={1000}>
        <li>Lisbon</li>
        <li>Porto</li>
      </Carousel>,
      { onTestFinished }
    )
    const scrollBy = layOut(container)

    act(function () {
      container.querySelector<HTMLButtonElement>('[aria-label="Next"]')?.click()
    })

    expect(scrollBy).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(5000)
    expect(scrollBy).toHaveBeenCalledTimes(1)
  })

  it('answers a press on a side slide by bringing it to the middle', function ({
    expect,
    onTestFinished,
  }) {
    const onClick = vi.fn<() => void>()
    const container = mount(
      <Carousel label="Towns" overlap>
        <li>
          <button onClick={onClick}>Lisbon</button>
        </li>
        <li>
          <button onClick={onClick}>Porto</button>
        </li>
      </Carousel>,
      { onTestFinished }
    )
    const scrollBy = layOut(container)
    const [middle, side] = container.querySelectorAll<HTMLButtonElement>('li button')

    act(function () {
      side?.click()
    })

    expect(onClick).not.toHaveBeenCalled()
    expect(scrollBy).toHaveBeenCalledTimes(1)

    act(function () {
      middle?.click()
    })

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
