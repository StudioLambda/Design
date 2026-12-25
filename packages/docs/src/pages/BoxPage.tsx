import { type BoxProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Box.
 */
export function BoxPage() {
  return (
    <>
      <Example name="BoxSurfaces" title="Surfaces">
        Give a card to what people work with as one thing, such as a chart, a form or a price to
        choose. Leave what they only read, such as notes or a list of people, on the page. A float
        is over something else, so it has the shadow. A fill groups something inside a card.
      </Example>
      <Example name="BoxSize" title="A named width">
        It fills its parent up to that width, so it needs no breakpoint.
      </Example>
      <Example name="BoxRatio" title="A fixed shape">
        The content fills it, and an image is cropped to fit, so nothing moves when it loads.
      </Example>
      <PropList<BoxProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'article' | 'section' | 'li'",
            initial: "'div'",
            text: 'Element to render.',
          },
          surface: {
            type: "'card' | 'float' | 'fill'",
            initial: 'no surface',
            text: 'What it is made of. A card is flat, a float has a shadow, and a fill groups something inside a card.',
          },
          padding: {
            type: "Responsive<Space | 'none' | 'surface'>",
            initial: 'surface with a surface, none without one',
            text: 'Space around the content. The one called surface is that of every card or float. With no surface it lines up a title with that of a card beside it.',
          },
          corners: {
            type: "'photo' | 'small' | 'control' | 'large' | 'surface'",
            initial: "'surface'",
            text: 'Radius of the corners, from the radius tokens.',
          },
          size: {
            type: "'small' | 'medium' | 'reading'",
            initial: 'no limit',
            text: 'The most room it takes: 20rem, 32rem or a column of text.',
          },
          ratio: {
            type: "'square' | 'photo' | 'video'",
            initial: 'the height of the content',
            text: 'Keeps its shape at any width: 1:1, 3:2 or 16:9.',
          },
          grow: {
            type: 'boolean',
            initial: 'false',
            text: 'Takes the room that the other children of a Stack leave.',
          },
        }}
      />
    </>
  )
}
