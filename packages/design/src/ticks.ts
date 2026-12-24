/**
 * Multiples that are easy to read on an axis.
 */
const steps = [1, 2, 2.5, 5, 10]

/**
 * Picks round numbers for an axis, about four apart. They are evenly
 * spaced, and the first and the last one hold every value between them.
 *
 * @param low - The lowest value to hold.
 * @param high - The highest value to hold.
 * @returns The numbers, from the lowest. At least two.
 *
 * @example
 * toTicks(0, 87) // [0, 25, 50, 75, 100]
 */
export function toTicks(low: number, high: number) {
  const target = (high > low ? high - low : 1) / 4
  const power = 10 ** Math.floor(Math.log10(target))
  const step = (steps.find((step) => step * power >= target) ?? 10) * power
  const first = Math.floor(low / step)
  const last = Math.max(Math.ceil(high / step), first + 1)

  // Rounded, because a sum of fractions is a little off.
  return Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(12))
  )
}
