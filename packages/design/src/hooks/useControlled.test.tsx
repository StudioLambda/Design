import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { useControlled } from 'design:hooks/useControlled'
import { mount } from 'design:test-helpers'

interface CounterProps {
  readonly value?: number
  readonly onChange: (value: number) => void
}

function Counter({ value, onChange }: CounterProps) {
  const [count, setCount] = useControlled({ value, defaultValue: 1, onChange })

  return <button onClick={() => setCount(count + 1)}>{count}</button>
}

describe('useControlled', function () {
  it('keeps its own value and reports each change', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: number) => void>()
    const container = mount(<Counter onChange={onChange} />, { onTestFinished })

    act(function () {
      container.querySelector('button')?.click()
    })

    expect(container.textContent).toBe('2')
    expect(onChange).toHaveBeenCalledExactlyOnceWith(2)
  })

  it('reports a change and waits for the caller to make it', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: number) => void>()
    const container = mount(<Counter value={0} onChange={onChange} />, { onTestFinished })

    act(function () {
      container.querySelector('button')?.click()
    })

    expect(container.textContent).toBe('0')
    expect(onChange).toHaveBeenCalledExactlyOnceWith(1)
  })
})
