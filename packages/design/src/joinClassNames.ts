/**
 * Joins the class of a component with the one its caller passed.
 *
 * @param own - Class of the component.
 * @param extra - Class from the `className` prop, if there is one.
 * @returns The value for the `class` attribute.
 *
 * @example
 * joinClassNames(styles.root, className)
 */
export function joinClassNames(own: string, extra?: string) {
  return extra ? `${own} ${extra}` : own
}
