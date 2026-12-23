import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Accordion.module.css'

/**
 * Props for the Accordion component, extending the native div
 * attributes, including `ref`.
 *
 * @example
 * const props: AccordionProps = {
 *   children: <AccordionItem summary="Shipping">Two to four days.</AccordionItem>,
 * }
 * const view = <Accordion {...props} />
 */
export interface AccordionProps extends ComponentProps<'div'> {}

/**
 * Groups AccordionItem components, with a hairline between them. It
 * takes the width of its parent and sends no JavaScript.
 *
 * Each item opens on its own. To keep one open at a time, give all of
 * them the same `name`.
 *
 * @param props - Native div attributes, with the items as children.
 *
 * @example
 * const view = (
 *   <Accordion>
 *     <AccordionItem summary="Shipping">Two to four days.</AccordionItem>
 *     <AccordionItem summary="Returns">Within a month.</AccordionItem>
 *   </Accordion>
 * )
 */
export function Accordion({ className, ...props }: AccordionProps) {
  return <div className={joinClassNames(styles.root, className)} {...props} />
}
