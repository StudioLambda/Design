import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { TableOfContents, type TableOfContentsHeading } from 'design:components/TableOfContents'
import { mount } from 'design:test-helpers'

const headings = [
  { id: 'tools', text: 'What you need', depth: 2 },
  { id: 'wobble', text: 'Find the wobble', depth: 2 },
]

describe('TableOfContents', function () {
  it('marks and reports the last heading above the reading line', function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(heading: TableOfContentsHeading | undefined) => void>()
    const container = mount(
      <>
        <TableOfContents headings={headings} onChange={onChange} />
        {headings.map(({ id }) => (
          <h2
            key={id}
            id={id}
            ref={(heading) => {
              if (heading !== null) {
                heading.getBoundingClientRect = () => new DOMRect(0, id === 'tools' ? 500 : 900)
              }
            }}
          />
        ))}
      </>,
      { onTestFinished }
    )

    expect(container.querySelector('[aria-current]')).toBe(null)
    expect(onChange).not.toHaveBeenCalled()

    act(function () {
      for (const heading of container.querySelectorAll('h2')) {
        heading.getBoundingClientRect = () => new DOMRect(0, heading.id === 'tools' ? -300 : 100)
      }

      window.dispatchEvent(new Event('scroll'))
    })

    expect(container.querySelector('[aria-current]')?.getAttribute('href')).toBe('#wobble')
    expect(onChange).toHaveBeenCalledExactlyOnceWith(headings[1])
  })
})
