import styles from './Blank.module.css'

/**
 * Props for the Blank component.
 */
export interface BlankProps {
  /**
   * How many lines of text it stands for. Defaults to none.
   */
  readonly lines?: number

  /**
   * Height of a block above the lines, in pixels, such as a picture.
   * Defaults to no block.
   */
  readonly block?: number
}

/**
 * Stands in for the content of a page in a poster, so that only the
 * component on display has words. A Skeleton would say that it is loading.
 *
 * @param props - How many lines, and the height of the block.
 */
export function Blank({ lines = 0, block }: BlankProps) {
  return (
    <div className={styles.root} aria-hidden="true">
      {block !== undefined && <div className={styles.block} style={{ height: block }} />}
      {Array.from({ length: lines }, (_, index) => (
        <div key={index} className={styles.line} />
      ))}
    </div>
  )
}
