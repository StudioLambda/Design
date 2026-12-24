'use client'

import { use, useId, type ReactNode } from 'react'
import { HeaderViewContext } from 'design:components/HeaderViewContext'
import { Highlight } from 'design:components/Highlight'
import styles from './HeaderMark.module.css'

/**
 * Props for the HeaderMark component.
 *
 * @example
 * const props: HeaderMarkProps = {}
 * const view = <HeaderMark {...props} />
 */
export interface HeaderMarkProps {
  /**
   * What is drawn on it, such as how much of an article is read. It is cut
   * at the corners of the fill. Defaults to nothing.
   *
   * @example
   * const view = <HeaderMark><span className="progress" /></HeaderMark>
   */
  readonly children?: ReactNode
}

/**
 * Marks where the highlight goes in a `view` of a Header that has no link
 * for the current page. It is the soft fill of the element around it, so put
 * it in one without a fill of its own, such as a `bare` Button. The highlight
 * then comes from the current link of the last view, and goes back to it.
 *
 * @param props - What is drawn on the fill.
 *
 * @example
 * const view = (
 *   <Header
 *     view="article"
 *     actions={
 *       <Button variant="bare" popoverTarget="contents">
 *         <HeaderMark />
 *         Contents
 *       </Button>
 *     }
 *   />
 * )
 */
export function HeaderMark({ children }: HeaderMarkProps) {
  const id = useId()
  const shared = use(HeaderViewContext)

  if (shared === null) {
    return null
  }

  return (
    <Highlight layoutId={shared ?? id} radius={12} className={styles.root}>
      {children}
    </Highlight>
  )
}
