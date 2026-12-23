/**
 * Takes the initials of a name, in any script: the first character of the
 * first word, and that of the last one. A name of one word has one, as
 * does a name in a script that puts no space between words.
 *
 * Punctuation and emoji do not count, so `(Ana) Puig` gives `AP`. A name
 * without letters or digits gives an empty text.
 *
 * @param name - Name of a person or a team.
 * @returns One or two characters, in upper case where the script has it.
 *
 * @example
 * toInitials('Ana Puig Serra') // 'AS', with an invisible character between the two
 */
export function toInitials(name: string) {
  const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  const initials = name
    .split(/\s+/u)
    .map((word) =>
      Array.from(segmenter.segment(word), ({ segment }) => segment).find((character) =>
        /[\p{L}\p{N}]/u.test(character)
      )
    )
    .filter((initial) => initial !== undefined)

  // The non-joiner keeps two Arabic letters from joining into a word.
  return [...initials.slice(0, 1), ...initials.slice(1).slice(-1)].join('\u200C').toUpperCase()
}
