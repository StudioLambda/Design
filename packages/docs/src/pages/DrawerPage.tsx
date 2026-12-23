import { type DrawerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Drawer.
 */
export function DrawerPage() {
  return (
    <>
      <Example name="DrawerSides" title="Sides">
        It follows the pointer when it is dragged by its header, and closes past a third of its size
        or with a quick flick. At a side, a finger can drag it from anywhere.
      </Example>
      <PropList<DrawerProps, 'dialog'>
        element="dialog"
        items={{
          title: {
            type: 'ReactNode',
            text: 'Names the drawer, and stays at the top while the content scrolls.',
          },
          side: {
            type: "'start' | 'end' | 'bottom'",
            initial: "'end'",
            text: 'The edge of the screen it comes from.',
          },
          actions: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Buttons at the bottom, which stay in view while the content scrolls.',
          },
          closeLabel: {
            type: 'string',
            initial: "'Close'",
            text: 'Accessible name of the button that closes it.',
          },
        }}
      />
    </>
  )
}
