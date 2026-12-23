import { useId, type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Table.module.css'

/**
 * Props for the Table component, extending the native attributes of the
 * `div` that scrolls, including `ref`.
 *
 * @example
 * const props: TableProps = { caption: 'Planets', children: <tbody /> }
 * const view = <Table {...props} />
 */
export interface TableProps extends ComponentProps<'div'> {
  /**
   * What the table shows. It is the visible caption, and it also names
   * the area that scrolls.
   *
   * @example
   * const view = <Table caption="Planets">{rows}</Table>
   */
  readonly caption: ReactNode

  /**
   * The native `<thead>`, `<tbody>` and `<tfoot>`. Give each header a
   * `scope`. Three attributes change how a cell looks:
   *
   * - `data-numeric` on a `<th>` or `<td>` aligns numbers to the end.
   * - `aria-sort` on a `<th>` shows the direction. Set it to `none` on a
   *   column that can be sorted and is not.
   * - A link or a button directly inside a `<th>` with `aria-sort` fills
   *   the header. The caller does the sorting.
   *
   * @example
   * const view = (
   *   <Table caption="Planets">
   *     <thead>
   *       <tr>
   *         <th scope="col" aria-sort="ascending">
   *           <a href="?sort=-name">Name</a>
   *         </th>
   *         <th scope="col" data-numeric>
   *           Diameter
   *         </th>
   *       </tr>
   *     </thead>
   *     <tbody>
   *       <tr>
   *         <th scope="row">Earth</th>
   *         <td data-numeric>12,756</td>
   *       </tr>
   *     </tbody>
   *   </Table>
   * )
   */
  readonly children?: ReactNode
}

/**
 * Renders a native table on a surface that scrolls when the table does
 * not fit. The surface takes focus, so the arrow keys scroll it.
 *
 * It is at most 80% as tall as the window, and the header row stays in
 * view while the rows move. Set another `max-height` with `className` or
 * `style`. One highlight follows the pointer from row to row, in CSS alone.
 *
 * @param props - Native `div` attributes, the caption and the rows.
 *
 * @example
 * const view = (
 *   <Table caption="Planets">
 *     <tbody>
 *       <tr>
 *         <th scope="row">Earth</th>
 *         <td data-numeric>12,756</td>
 *       </tr>
 *     </tbody>
 *   </Table>
 * )
 */
export function Table({ caption, className, children, ...props }: TableProps) {
  const captionId = useId()

  return (
    <div
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={joinClassNames(styles.root, className)}
      {...props}>
      <table className={styles.table}>
        <caption className={styles.caption}>
          <span id={captionId}>{caption}</span>
        </caption>
        {children}
      </table>
      <div className={styles.highlight} aria-hidden="true" />
    </div>
  )
}
