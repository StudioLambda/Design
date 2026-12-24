import { type ColorPickerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of ColorPicker.
 */
export function ColorPickerPage() {
  return (
    <>
      <Example name="ColorPickerSwatches" title="Swatches">
        Offer the colors that fit, and leave the area for the rest. The code can also be typed or
        pasted, with three digits or six.
      </Example>
      <Example name="ColorPickerSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<ColorPickerProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          value: {
            type: 'string',
            initial: 'none',
            text: 'The color as #rrggbb, when the caller keeps it.',
          },
          defaultValue: {
            type: 'string',
            initial: "'#000000'",
            text: 'The first color, when the component keeps it.',
          },
          onChange: {
            type: '(value: string) => void',
            initial: 'none',
            text: 'Called with the color as #rrggbb while it changes, and not with an event.',
          },
          swatches: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'Colors to pick with one press, as #rrggbb.',
          },
          openLabel: {
            type: 'string',
            initial: "'Pick a color'",
            text: 'Accessible name of the button and of the panel it opens.',
          },
          areaLabel: {
            type: 'string',
            initial: "'Saturation and brightness'",
            text: 'Accessible name of the area for saturation and brightness.',
          },
          hueLabel: {
            type: 'string',
            initial: "'Hue'",
            text: 'Accessible name of the slider for the hue.',
          },
        }}
      />
    </>
  )
}
