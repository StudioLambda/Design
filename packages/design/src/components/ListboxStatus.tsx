import styles from './ListboxStatus.module.css'

/**
 * Props for the ListboxStatus component.
 */
export interface ListboxStatusProps {
  /**
   * How many items the list shows, or `undefined` while it is closed or
   * out of date, when there is nothing to say.
   */
  readonly count: number | undefined

  /**
   * Name of what was found, read before the number.
   */
  readonly resultsLabel: string

  /**
   * What to say when nothing was found.
   */
  readonly emptyLabel: string
}

/**
 * Tells screen readers how many items a Listbox shows. It is internal.
 * Keep it outside what opens and closes: a live region has to be there
 * before its text changes, or the change is not announced.
 *
 * @param props - The number of items and the words for it.
 */
export function ListboxStatus({ count, resultsLabel, emptyLabel }: ListboxStatusProps) {
  return (
    <span className={styles.root} role="status">
      {/* The number goes last, so one text is right for any number in any language. */}
      {count === 0 ? emptyLabel : count !== undefined && `${resultsLabel}: ${count}`}
    </span>
  )
}
