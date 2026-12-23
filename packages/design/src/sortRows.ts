import { type DataTableRow, type DataTableSort } from 'design:components/DataTable'

/**
 * Puts the rows of a DataTable in order. Numbers go by size, and texts
 * as the language does it, with the numbers inside them by size too.
 * Rows with nothing to compare go last in both directions.
 *
 * @param rows - The rows, which stay as they are.
 * @param sort - The column and the direction, or `undefined` for none.
 * @param locale - Language of the texts.
 * @returns The rows in the new order.
 *
 * @example
 * sortRows(rows, { key: 'size', direction: 'descending' }, 'en')
 */
export function sortRows(
  rows: readonly DataTableRow[],
  sort: DataTableSort | undefined,
  locale: string
) {
  if (sort === undefined) {
    return rows
  }

  const { key, direction } = sort
  const sign = direction === 'ascending' ? 1 : -1
  const collator = new Intl.Collator(locale, { numeric: true })

  return rows.toSorted(function (first, second) {
    const a = getSortValue(first, key)
    const b = getSortValue(second, key)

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
 * Finds what a row is sorted by: its own value, or else its cell.
 */
function getSortValue({ cells, sortValues }: DataTableRow, key: string) {
  const value = sortValues?.[key] ?? cells[key]

  return (typeof value === 'string' && value !== '') || typeof value === 'number'
    ? value
    : undefined
}
