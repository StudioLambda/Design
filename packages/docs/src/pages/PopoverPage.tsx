import { type PopoverProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Popover.
 */
export function PopoverPage() {
  return (
    <>
      <Example name="PopoverControls" title="With controls">
        Give it the role of a dialog and a name when it holds controls. A button inside closes it
        with popoverTargetAction. For a list of actions, use Menu.
      </Example>
      <Example name="PopoverLink" title="On hover">
        A link with interestFor shows it on hover and on keyboard focus. Touch may never show it, so
        it only adds to what the page behind the link says.
      </Example>
      <PropList<PopoverProps, 'div'> element="div" items={{}} />
    </>
  )
}
