import { type CarouselProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Carousel.
 */
export function CarouselPage() {
  return (
    <>
      <Example name="CarouselImages" title="One at a time">
        Without columns each slide takes the row, and a part of the next one shows. Each child is a
        list item.
      </Example>
      <PropList<CarouselProps, 'div'>
        element="div"
        items={{
          label: { type: 'string', text: 'What the slides are, for screen readers.' },
          columns: {
            type: 'Responsive<1 | 2 | 3 | 4>',
            initial: '1',
            text: 'How many slides are side by side.',
          },
          previousLabel: {
            type: 'string',
            initial: "'Previous'",
            text: 'Name of the button that goes back.',
          },
          nextLabel: {
            type: 'string',
            initial: "'Next'",
            text: 'Name of the button that goes on.',
          },
        }}
      />
    </>
  )
}
