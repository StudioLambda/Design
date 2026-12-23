import { type ToasterProps, type ToastOptions } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples of toast, its options and the props of Toaster.
 */
export function ToasterPage() {
  return (
    <>
      <Example name="ToasterPromise" title="Waiting for a promise">
        The loading toast turns into its result in place. An error stays until it is dismissed, and
        a success goes away by itself.
      </Example>
      <Example name="ToasterProgress" title="With progress">
        Change a toast through the id that toast returns. Once it is gone, an update does nothing.
      </Example>
      <Example name="ToasterInDialog" title="Above a dialog">
        A modal dialog makes the rest of the page inert, so the Toaster moves into the dialog while
        it is open. Press F8 to move the focus to the last toast, and Escape to dismiss it.
      </Example>
      <Example name="ToasterMany" title="Many at once">
        Three show at most, with a count of the rest. Those come back as the others are dismissed.
        Drag a toast to the side or towards the edge to dismiss it.
      </Example>
      <PropList<ToastOptions>
        title="Options of toast"
        items={{
          id: {
            type: 'string',
            initial: 'a new one',
            text: 'Names the toast. Another one with the same id changes the first in place.',
          },
          status: {
            type: "'info' | 'success' | 'warning' | 'error' | 'loading'",
            initial: "'info'",
            text: 'Picks the icon. An error stays until it is dismissed, and loading until it is updated.',
          },
          description: { type: 'string', initial: 'none', text: 'A second line.' },
          action: {
            type: '{ label: string, run: () => Promise<void> }',
            initial: 'none',
            text: 'A button that dismisses the toast and then runs in a transition. The toast waits for the person.',
          },
          progress: {
            type: 'number',
            initial: 'none',
            text: 'How far a loading toast is, from 0 to 1.',
          },
          duration: {
            type: 'number',
            initial: '5000, or Infinity for one that waits',
            text: 'How long it stays, in milliseconds. The countdown stops on hover, on focus and while the page is hidden.',
          },
        }}
      />
      <PropList<ToasterProps, 'section'>
        element="section"
        items={{
          placement: {
            type: "'top' | 'bottom'",
            initial: "'top'",
            text: 'Edge of the screen that the toasts are at.',
          },
          label: {
            type: 'string',
            initial: "'Notifications (F8)'",
            text: 'Accessible name of the region that holds the toasts.',
          },
          dismissLabel: {
            type: 'string',
            initial: "'Dismiss'",
            text: 'Accessible name of the button that dismisses a toast.',
          },
        }}
      />
    </>
  )
}
