import { type AvatarProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Avatar.
 */
export function AvatarPage() {
  return (
    <>
      <Example name="AvatarSizes" title="Sizes and scripts">
        The initials are the first character of the first and the last word. A name without spaces
        has one.
      </Example>
      <Example name="AvatarStatus" title="With a status">
        The dot is amber for away and rose for offline, and screen readers get it in words. Say it
        in your own words with statusLabel. For an icon on a corner, such as a lock, put an
        Indicator around it.
      </Example>
      <PropList<AvatarProps, 'span'>
        element="span"
        items={{
          name: {
            type: 'string',
            initial: 'none',
            text: 'Gives the initials, and is what screen readers say. Without one it shows an icon.',
          },
          src: {
            type: 'string',
            initial: 'none',
            text: 'Address of the picture. The initials stay behind it while it loads, and if it fails.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: 'that of its AvatarGroup, or medium',
            text: 'How large it is.',
          },
          status: {
            type: "'online' | 'away' | 'offline'",
            initial: 'none',
            text: 'Whether the person is here.',
          },
          statusLabel: {
            type: 'string',
            initial: 'Online, Away or Offline',
            text: 'The status in words.',
          },
        }}
      />
    </>
  )
}
