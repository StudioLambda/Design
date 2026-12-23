import { type ImageProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Image.
 */
export function ImagePage() {
  return (
    <>
      <Example name="ImageFormats" title="Formats, and the main picture">
        The browser takes the first format it can show, in the width that fits. Give the main
        picture of a page priority: it loads before the others, and shows as it arrives.
      </Example>
      <Example name="ImageRatio" title="Another shape">
        The place is there before the picture, so nothing moves. A picture of another shape is
        cropped.
      </Example>
      <Example name="ImageFit" title="Cropped or whole">
        With contain, all of the picture shows. It suits logos and products.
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
          fit: {
            type: "'cover' | 'contain'",
            initial: "'cover'",
            text: 'Whether a picture of another shape is cropped or shows whole.',
          },
          preview: {
            type: 'string',
            initial: 'none, which shows a skeleton',
            text: 'Address of a small version, 32 pixels wide or so. It shows blurred until the picture is there.',
          },
          sources: {
            type: 'readonly ImageSource[]',
            initial: 'none',
            text: 'Other formats, best first, or another picture for some screens. Each has a srcSet, with a type or a media.',
          },
          priority: {
            type: 'boolean',
            initial: 'false',
            text: 'Loads it at once and before others. For the main picture in view from the start. The others wait until they are near the screen.',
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
