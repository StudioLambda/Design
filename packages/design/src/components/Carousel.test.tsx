import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Carousel } from 'design:components/Carousel'
import { mount } from 'design:test-helpers'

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
    const scrollBy = vi.fn<() => void>()

    // On screen, which only a layout can tell.
    container.firstElementChild!.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
    container.querySelector('[role="region"]')!.scrollBy = scrollBy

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
    const scrollBy = vi.fn<() => void>()

    container.firstElementChild!.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
    container.querySelector('[role="region"]')!.scrollBy = scrollBy

    act(function () {
      container.querySelector<HTMLButtonElement>('[aria-label="Previous"]')?.click()
    })

    scrollBy.mockClear()
    vi.advanceTimersByTime(5000)
    expect(scrollBy).not.toHaveBeenCalled()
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
    const scrollBy = vi.fn<() => void>()
    const [middle, side] = container.querySelectorAll<HTMLButtonElement>('li button')

    container.querySelector('[role="region"]')!.scrollBy = scrollBy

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
