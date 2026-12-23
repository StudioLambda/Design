import { type ImageProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Image.
 */
export function ImagePage() {
  return (
    <>
      <Example name="ImageRatio" title="Another shape">
        The place is there before the picture, so nothing moves. A picture of another shape is
        cropped.
      </Example>
      <Example name="ImageFailure" title="When it fails">
        The words of alt take its place.
      </Example>
      <PropList<ImageProps, 'img'>
        element="img"
        items={{
          alt: {
            type: 'string',
            text: 'What the picture shows, in words. Empty for one that only decorates.',
          },
          ratio: {
            type: 'number',
            initial: 'that of width and height, or 3 / 2',
            text: 'Its width divided by its height.',
          },
          caption: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Text below the picture, which belongs to it.',
          },
        }}
      />
    </>
  )
}
