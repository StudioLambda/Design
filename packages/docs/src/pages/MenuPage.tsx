import { type MenuItemProps, type MenuProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Menu and its items.
 */
export function MenuPage() {
  return (
    <>
      <Example name="MenuWithIcons" title="Links and icons">
        An item with an href is a real link, so a server component can render the whole menu. Put an
        icon before the label. Typing the first letters of a label finds its item.
      </Example>
      <PropList<MenuProps, 'div'>
        element="div"
        items={{
          label: {
            type: 'string',
            text: 'Accessible name of the menu. Use the name of the button that opens it.',
          },
        }}
      />
      <PropList<MenuItemProps, 'a'>
        title="MenuItem"
        element="a"
        items={{
          action: {
            type: '() => Promise<void>',
            initial: 'none',
            text: 'Runs in a transition when the item is chosen. The item shows a spinner until the promise settles, and then the menu closes. It can be a Server Function.',
          },
          disabled: {
            type: 'boolean',
            initial: 'false',
            text: 'Whether the item cannot be chosen now. It stays in view, and the keyboard skips it.',
          },
          variant: {
            type: "'plain' | 'danger'",
            initial: "'plain'",
            text: 'Use danger for what cannot be undone.',
          },
        }}
      />
    </>
  )
}
