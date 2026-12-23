/**
 * Joins the class of a component with others, such as the one its
 * caller passed.
 *
 * @param own - Class of the component.
 * @param extras - More classes. Those that are missing do not count.
 * @returns The value for the `class` attribute.
 *
 * @example
 * joinClassNames(styles.root, className)
 */
export function joinClassNames(own: string, ...extras: readonly (string | undefined)[]) {
  return [own, ...extras].filter(Boolean).join(' ')
}
