import { type SliderProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Slider.
 */
export function SliderPage() {
  return (
    <>
      <Example name="SliderRange" title="A range">
        Pass a pair of numbers for two thumbs, which cannot pass each other. A press on the track
        moves the nearest one, and the form gets both numbers under one name. With 50 steps or
        fewer, the bar has a mark for each.
      </Example>
      <Example name="SliderFormat" title="Units">
        Pass the options of Intl.NumberFormat to write the number as money, a percentage or a unit.
      </Example>
      <Example name="SliderSize" title="Sizes">
        Use <code>small</code> in a dense list. On a touch screen its track keeps its height.
      </Example>
      <PropList<SliderProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large the thumb, the track and the number are.',
          },
          value: {
            type: 'number | readonly [number, number]',
            initial: 'none',
            text: 'The number, or both ends of a range, when the caller keeps it.',
          },
          defaultValue: {
            type: 'number | readonly [number, number]',
            initial: 'min',
            text: 'The value at first, when the component keeps it. A pair makes it a range.',
          },
          onChange: {
            type: '(value: number | readonly [number, number]) => void',
            initial: 'none',
            text: 'Called with the value while a thumb moves, and not with an event.',
          },
          min: { type: 'number', initial: '0', text: 'The lowest number.' },
          max: { type: 'number', initial: '100', text: 'The highest number.' },
          step: { type: 'number', initial: '1', text: 'How far each key press goes.' },
          format: {
            type: 'Intl.NumberFormatOptions',
            initial: 'a plain number',
            text: 'How the number is written.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language of the number.' },
          startLabel: {
            type: 'string',
            initial: "'From'",
            text: 'Accessible name of the thumb with the lower number of a range.',
          },
          endLabel: {
            type: 'string',
            initial: "'To'",
            text: 'Accessible name of the thumb with the higher number of a range.',
          },
        }}
      />
    </>
  )
}
