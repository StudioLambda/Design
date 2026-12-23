import { type AvatarGroupProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of AvatarGroup.
 */
export function AvatarGroupPage() {
  return (
    <>
      <Example name="AvatarGroupButton" title="In a button">
        The avatars spread apart when the pointer is on them or the focus is on the button. The room
        they take stays the same.
      </Example>
      <PropList<AvatarGroupProps, 'span'>
        element="span"
        items={{
          children: {
            type: 'ReactNode',
            text: 'The avatars, or what holds one each, such as a link.',
          },
          max: {
            type: 'number',
            initial: 'all of them',
            text: 'How many to show. A number takes the place of the rest.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Size of all the avatars. Give them none of their own here.',
          },
          moreLabel: {
            type: 'string',
            initial: "'more'",
            text: 'Goes after the number of those left out, for screen readers.',
          },
        }}
      />
    </>
  )
}
