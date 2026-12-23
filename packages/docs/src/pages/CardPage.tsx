import { type CardProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Card.
 */
export function CardPage() {
  return (
    <>
      <Example name="CardVariants" title="Raised and flat">
        Raise the one thing that matters on the page. Use flat for the rest.
      </Example>
      <PropList<CardProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'article' | 'section' | 'li'",
            initial: "'div'",
            text: 'Element to render.',
          },
          variant: {
            type: "'raised' | 'flat'",
            initial: "'raised'",
            text: 'Lifted off the page, or a soft fill.',
          },
        }}
      />
    </>
  )
}
