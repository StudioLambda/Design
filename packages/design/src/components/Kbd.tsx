import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Kbd.module.css'

/**
 * Props for the Kbd component, the native attributes of `<kbd>`,
 * including `ref`.
 *
 * @example
 * const props: KbdProps = { children: 'Esc' }
 * const view = <Kbd {...props} />
 */
export type KbdProps = ComponentProps<'kbd'>

/**
 * Renders a key in a text, in the size and the color of that text, so it
 * also goes in a Tooltip or a Button. For a shortcut, use one for each key.
 *
 * Write the name of a key where you can, because screen readers may not
 * know a sign such as `⌘`.
 *
 * @param props - Native `<kbd>` attributes.
 *
 * @example
 * const view = <Text>Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search.</Text>
 */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={joinClassNames(styles.root, className)} {...props} />
}
