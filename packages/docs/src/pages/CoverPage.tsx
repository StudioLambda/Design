import { type CoverProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Cover.
 */
export function CoverPage() {
  return (
    <>
      <Example name="CoverCenter" title="In the middle">
        The whole picture is dimmed, so the text can be anywhere on it. What is inside takes its
        dark look in both themes, because the picture is behind it and not the page.
      </Example>
      <PropList<CoverProps, 'div'>
        element="div"
        items={{
          image: {
            type: 'ReactNode',
            text: 'The picture, as an Image. It fills the Cover, so its own ratio and caption do not count.',
          },
          placement: {
            type: "'bottom' | 'center'",
            initial: "'bottom'",
            text: 'Where the contents are. At the bottom, the picture stays clear above them.',
          },
          ratio: {
            type: 'Responsive<number>',
            initial: '4 / 5, and 2 from the medium width',
            text: 'Its width divided by its height. It grows taller when the contents need it.',
          },
        }}
      />
    </>
  )
}
