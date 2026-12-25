import { type CommandPaletteProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of CommandPalette.
 */
export function CommandPalettePage() {
  return (
    <>
      <Example name="CommandPaletteLinks" title="Only links">
        A command with an href is a real link, so a router can handle it. Its keywords are other
        words for the same thing: here, calendar finds DatePicker. Commands without actions are
        plain data, and the palette can be used from a server component.
      </Example>
      <PropList<CommandPaletteProps, 'dialog'>
        element="dialog"
        items={{
          groups: {
            type: 'readonly { title: string; commands: readonly Command[] }[]',
            text: 'What there is to search. A command has a label, optional keywords that also find it, an optional hint for its shortcut, and either an href or an action. An action returns a promise, and runs in a transition after the palette closes. Its command cannot be chosen again until it settles.',
          },
          shortcut: {
            type: 'string',
            initial: 'none',
            text: 'The letter that opens and closes it together with Command on Apple devices, and Control on others. It does nothing when something else handled the key or another dialog is open.',
          },
          searchLabel: {
            type: 'string',
            initial: "'Search commands'",
            text: 'Names the search field.',
          },
          resultsLabel: {
            type: 'string',
            initial: "'Results'",
            text: 'Names the list for screen readers, and announces how many commands it has.',
          },
          emptyLabel: {
            type: 'string',
            initial: "'No results'",
            text: 'Shown and announced when nothing matches.',
          },
          closeLabel: {
            type: 'string',
            initial: "'Close'",
            text: 'Accessible name of the button that closes it.',
          },
        }}
      />
    </>
  )
}
