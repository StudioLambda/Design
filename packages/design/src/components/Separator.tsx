import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Separator.module.css'

/**
 * Props for the Separator component, extending the native `hr`
 * attributes, including `ref`.
 *
 * @example
 * const props: SeparatorProps = { orientation: 'vertical' }
 * const view = <Separator {...props} />
 */
export interface SeparatorProps extends ComponentProps<'hr'> {
  /**
   * Direction of the line. A `vertical` one takes the height of the row
   * it is in. Defaults to `horizontal`.
   *
   * @example
   * const view = <Separator orientation="vertical" />
   */
  readonly orientation?: 'horizontal' | 'vertical'
}

/**
 * Renders a hairline between two groups. Screen readers announce it, so
 * use space alone when the split is only visual.
 *
 * @param props - Native `hr` attributes and the orientation.
 *
 * @example
 * const view = <Separator />
 */
export function Separator({ orientation = 'horizontal', className, ...props }: SeparatorProps) {
  return (
    <hr
      className={joinClassNames(styles.root, className)}
      aria-orientation={orientation}
      {...props}
    />
  )
}
