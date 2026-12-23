import { type SliderProps, type RangeSliderProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Slider.
 */
export function SliderPage() {
  return (
    <>
      <Example name="SliderRange" title="A range">
        RangeSlider has two thumbs that cannot pass each other. A press on the track moves the
        nearest one. With 50 steps or fewer, the bar has a mark for each.
      </Example>
      <Example name="SliderFormat" title="Units">
        Pass the options of Intl.NumberFormat to write the number as money, a percentage or a unit.
      </Example>
      <PropList<SliderProps, 'input'>
        title="Slider"
        element="input"
        items={{
          value: { type: 'number', initial: 'none', text: 'The number, when the caller keeps it.' },
          defaultValue: {
            type: 'number',
            initial: 'min',
            text: 'The first number, when the component keeps it.',
          },
          onChange: {
            type: '(value: number) => void',
            initial: 'none',
            text: 'Called with the number while the thumb moves, and not with an event.',
          },
          min: { type: 'number', initial: '0', text: 'The lowest number.' },
          max: { type: 'number', initial: '100', text: 'The highest number.' },
          format: {
            type: 'Intl.NumberFormatOptions',
            initial: 'a plain number',
            text: 'How the number is written.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language of the number.' },
        }}
      />
      <PropList<RangeSliderProps, 'div'>
        title="RangeSlider"
        element="div"
        items={{
          value: {
            type: 'readonly [number, number]',
            initial: 'none',
            text: 'Both numbers, when the caller keeps them.',
          },
          defaultValue: {
            type: 'readonly [number, number]',
            initial: '[min, max]',
            text: 'The first two numbers, when the component keeps them.',
          },
          onChange: {
            type: '(value: readonly [number, number]) => void',
            initial: 'none',
            text: 'Called with both numbers while a thumb moves, the lower one first.',
          },
          min: { type: 'number', initial: '0', text: 'The lowest number.' },
          max: { type: 'number', initial: '100', text: 'The highest number.' },
          step: { type: 'number', initial: '1', text: 'How far each key press goes.' },
          name: {
            type: 'string',
            initial: 'the name of the Field',
            text: 'Name in the submitted data, which has it twice.',
          },
          disabled: { type: 'boolean', initial: 'false', text: 'Whether it cannot be used.' },
          format: {
            type: 'Intl.NumberFormatOptions',
            initial: 'plain numbers',
            text: 'How the numbers are written.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language of the numbers.' },
          startLabel: {
            type: 'string',
            initial: "'From'",
            text: 'Accessible name of the thumb with the lower number.',
          },
          endLabel: {
            type: 'string',
            initial: "'To'",
            text: 'Accessible name of the thumb with the higher number.',
          },
        }}
      />
    </>
  )
}
