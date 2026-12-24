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
      <Example name="CarouselOverlap" title="One in front of the others">
        With overlap the one in the middle is the largest, and a press on another one brings it
        there. With loop it never ends, and with an interval it goes on by itself, until someone
        moves it or presses pause. Each works without the others. Around it, a Lightbox opens the
        picture in the middle.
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
          overlap: {
            type: 'boolean',
            initial: 'false',
            text: 'Shows one slide in the middle, over smaller ones at its sides. Each list item then holds one element.',
          },
          loop: {
            type: 'boolean',
            initial: 'false',
            text: 'Goes on from the last slide to the first one, so both sides are always full.',
          },
          interval: {
            type: 'number',
            initial: 'none, which only moves when asked to',
            text: 'How long each slide stays before the next one comes, in milliseconds. It stays paused once the visitor moves it, and never moves with reduced motion.',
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
          pauseLabel: {
            type: 'string',
            initial: "'Pause'",
            text: 'Name of the button that stops it, with an interval.',
          },
          playLabel: {
            type: 'string',
            initial: "'Play'",
            text: 'Name of the button that lets it go on, with an interval.',
          },
        }}
      />
    </>
  )
}
