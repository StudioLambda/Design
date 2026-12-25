import { Reveal, Skeleton, Tile } from '@studiolambda/design'
import { type Entry } from 'docs:catalogue'
import { LazyPreview } from 'docs:components/LazyPreview'
import { toStageStyle } from 'docs:components/Stage'
import { getPoster } from 'docs:examples'
import styles from './Gallery.module.css'

/**
 * Props for the Gallery component.
 */
export interface GalleryProps {
  /**
   * The components to show, in order.
   */
  readonly entries: readonly Entry[]

  /**
   * Whether they load on scroll, and not with the page. Use it for what is
   * not in view at first. Defaults to `false`.
   */
  readonly isLazy?: boolean
}

/**
 * Renders components at work, each one a link to its page. The columns
 * follow the width of the nearest container.
 *
 * @param props - The components, and when they load.
 */
export function Gallery({ entries, isLazy = false }: GalleryProps) {
  return (
    <ul className={styles.gallery}>
      {entries.map((entry) => (
        <Piece key={entry.path} entry={entry} isLazy={isLazy} />
      ))}
    </ul>
  )
}

/**
 * Props for the Piece component.
 */
interface PieceProps {
  /**
   * The component to show.
   */
  readonly entry: Entry

  /**
   * Whether it loads on scroll, and not with the page.
   */
  readonly isLazy: boolean
}

/**
 * Renders a component of the gallery, as a link to its page.
 */
function Piece({ entry, isLazy }: PieceProps) {
  const { Preview } = getPoster(entry.preview)

  return (
    <Tile
      as="li"
      surface="none"
      className={styles.item}
      title={entry.title}
      description={entry.summary}
      href={entry.path}
      stageStyle={toStageStyle(entry.path)}>
      {isLazy ? (
        <Reveal
          lazy
          fallback={
            <Skeleton shape="block" className={styles.skeleton} style={{ height: entry.height }} />
          }>
          <LazyPreview name={entry.preview} />
        </Reveal>
      ) : (
        <Preview />
      )}
    </Tile>
  )
}
