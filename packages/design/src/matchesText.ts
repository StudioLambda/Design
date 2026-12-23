/**
 * Removes case, accents and the middle dot of Catalan, so that
 * `paral·lel` and `PARALLEL` become the same text.
 */
function foldText(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f·]/g, '')
    .toLowerCase()
}

/**
 * Says if a text matches what someone typed to find it. Every word of
 * the query has to be somewhere in the text, in any order. Case and
 * accents do not count, and an empty query matches everything.
 *
 * @param text - The text to look in, such as the label of an option.
 * @param query - What was typed.
 * @returns Whether the text matches.
 *
 * @example
 * matchesText('Sant Martí', 'marti sant') // true
 */
export function matchesText(text: string, query: string) {
  const foldedText = foldText(text)

  return foldText(query)
    .split(/\s+/)
    .every((word) => foldedText.includes(word))
}

/**
 * Says if someone typed the whole text, give or take case, accents and
 * the spaces around it.
 *
 * @param text - The text to compare with, such as the label of an option.
 * @param query - What was typed.
 * @returns Whether both are the same text.
 *
 * @example
 * isSameText('Sant Martí', 'sant marti ') // true
 */
export function isSameText(text: string, query: string) {
  return foldText(text).trim() === foldText(query).trim()
}
