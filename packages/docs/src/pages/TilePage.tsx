import { type TileProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Tile.
 */
export function TilePage() {
  return (
    <>
      <Example name="TileLive" title="Without a link">
        What is on display can be used. With an href it cannot, because all of the tile is one link.
      </Example>
      <Example name="TilePlain" title="On the page">
        A control needs no frame. With no surface it stands on the page.
      </Example>
      <PropList<TileProps, 'div'>
        element="div"
        items={{
          children: {
            type: 'ReactNode',
            text: 'What is on display, centered on the card.',
          },
          title: {
            type: 'ReactNode',
            text: 'Names it, below the surface.',
          },
          description: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Says more in a line or two.',
          },
          href: {
            type: 'string',
            initial: 'none',
            text: 'Where the tile goes. The title is the link, and all of the tile can be pressed.',
          },
          level: {
            type: '2 | 3 | 4 | 5 | 6',
            initial: '3',
            text: 'Level of the title in the outline of the page.',
          },
          surface: {
            type: "'card' | 'none'",
            initial: "'card'",
            text: 'What it stands on. With none it stands on the page.',
          },
          as: {
            type: "'div' | 'article' | 'li'",
            initial: "'div'",
            text: 'Element to render.',
          },
          stageStyle: {
            type: 'CSSProperties',
            initial: 'none',
            text: 'Style of the surface, for a viewTransitionName that it shares with the page it goes to.',
          },
        }}
      />
    </>
  )
}
