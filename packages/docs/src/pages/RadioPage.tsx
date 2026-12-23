import { type RadioProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Radio.
 */
export function RadioPage() {
  return (
    <>
      <Example name="RadioGroupPreview" title="In a group">
        Radios with the same name are one choice. Put them in a RadioGroup, so that a screen reader
        says what the choice is about.
      </Example>
      <PropList<RadioProps, 'input'> element="input" items={{}} />
    </>
  )
}
