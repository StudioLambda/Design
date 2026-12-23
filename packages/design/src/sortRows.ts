import { type TableOrder, type TableRow } from 'design:components/Table'

/**
 * Puts the rows of a Table in order. Numbers go by size, and texts
 * as the language does it, with the numbers inside them by size too.
 * Rows with nothing to compare go last in both directions.
 *
 * @param rows - The rows, which stay as they are.
 * @param order - What to sort by, and the direction.
 * @param locale - Language of the texts.
 * @returns The rows in the new order.
 *
 * @example
 * sortRows(rows, { by: 'size', direction: 'descending' }, 'en')
 */
export function sortRows(rows: readonly TableRow[], { by, direction }: TableOrder, locale: string) {
  const sign = direction === 'ascending' ? 1 : -1
  const collator = new Intl.Collator(locale, { numeric: true })

  return rows.toSorted(function (first, second) {
    const a = getSortValue(first, by)
    const b = getSortValue(second, by)

    if (a === undefined || b === undefined) {
      return Number(a === undefined) - Number(b === undefined)
    }

    return (
      sign *
      (typeof a === 'number' && typeof b === 'number'
        ? a - b
        : collator.compare(String(a), String(b)))
    )
  })
}

/**
 * Finds what a row is sorted by. An empty text is nothing to compare.
 */
function getSortValue({ sortValues }: TableRow, by: string) {
  return sortValues?.[by] === '' ? undefined : sortValues?.[by]
}
