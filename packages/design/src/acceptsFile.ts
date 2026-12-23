/**
 * Says whether a file is of a type that a native file input accepts. The
 * browser applies `accept` to what is chosen, and not to what is dropped.
 *
 * @param file - The file, of which only the name and the type count.
 * @param accept - The attribute of the input, as in `image/*,.pdf`.
 * @returns Whether it matches, which is always so without an `accept`.
 *
 * @example
 * acceptsFile({ name: 'photo.png', type: 'image/png' }, 'image/*') // true
 */
export function acceptsFile({ name, type }: Pick<File, 'name' | 'type'>, accept = '') {
  const rules = accept
    .toLowerCase()
    .split(',')
    .map((rule) => rule.trim())
    .filter(Boolean)

  return (
    rules.length === 0 ||
    rules.some(function (rule) {
      if (rule.startsWith('.')) {
        return name.toLowerCase().endsWith(rule)
      }

      return rule.endsWith('/*')
        ? type.toLowerCase().startsWith(rule.slice(0, -1))
        : type.toLowerCase() === rule
    })
  )
}
