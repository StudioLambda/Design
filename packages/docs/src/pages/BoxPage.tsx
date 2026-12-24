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
        Use a panel for what people work with as one thing, such as a chart, a form or a price to
        choose. Leave what they only read, such as notes or a list of people, on the page. A fill
        groups quietly, and a floor is recessed, for something on display.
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
            type: "'panel' | 'fill' | 'floor'",
            initial: 'nothing',
            text: 'What it is made of: raised, a soft fill, or recessed.',
          },
          padding: {
            type: "Responsive<Space | 'none' | 'panel'>",
            initial: 'large with a surface, none without one',
            text: 'Space around the content. Use panel for a card beside a Table, to line up the titles, or with no surface for a title beside a card.',
          },
          corners: {
            type: "'photo' | 'small' | 'control' | 'panel' | 'surface'",
            initial: "'panel'",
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
