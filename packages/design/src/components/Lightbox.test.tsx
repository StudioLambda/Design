import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Lightbox } from 'design:components/Lightbox'
import { mount } from 'design:test-helpers'

const pictures = (
  <>
    <a href="/lisbon-large.jpg">
      <img src="/lisbon.jpg" alt="Lisbon" />
    </a>
    <a href="/about/">About</a>
    <a href="/porto-large.jpg">
      <img src="/porto.jpg" alt="Porto" />
    </a>
  </>
)

describe('Lightbox', function () {
  it('opens the picture of a link, and goes around with the arrow keys', function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(<Lightbox onChange={onChange}>{pictures}</Lightbox>, { onTestFinished })
    const dialog = container.querySelector('dialog')

    act(function () {
      container.querySelector<HTMLImageElement>('img[alt="Porto"]')?.click()
    })

    expect(dialog?.open).toBe(true)
    expect(dialog?.querySelector('[role="status"]')?.textContent).toBe('Porto')

    act(function () {
      dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    })

    expect(dialog?.querySelector('[role="status"]')?.textContent).toBe('Lisbon')
    expect(onChange.mock.calls).toEqual([[1], [0]])
  })

  it('waits for the caller to close it', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(
      <Lightbox value={0} onChange={onChange}>
        {pictures}
      </Lightbox>,
      { onTestFinished }
    )
    const dialog = container.querySelector('dialog')

    act(function () {
      dialog?.dispatchEvent(new Event('cancel', { cancelable: true }))
    })

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null)
    expect(dialog?.open).toBe(true)
  })
})
