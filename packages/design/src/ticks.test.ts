import { describe, it } from 'vitest'
import { toTicks } from 'design:ticks'

describe('toTicks', function () {
  it('holds the values between round numbers', function ({ expect }) {
    expect(toTicks(0, 87)).toEqual([0, 25, 50, 75, 100])
    expect(toTicks(1200, 2480)).toEqual([1000, 1500, 2000, 2500])
  })

  it('has no rounding errors in fractions', function ({ expect }) {
    expect(toTicks(0, 0.35)).toEqual([0, 0.1, 0.2, 0.3, 0.4])
  })

  it('still has an axis when every value is the same', function ({ expect }) {
    expect(toTicks(0, 0)).toEqual([0, 0.25])
    expect(toTicks(5, 5).length).toBeGreaterThan(1)
  })
})
