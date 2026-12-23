import { type AlertProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Alert.
 */
export function AlertPage() {
  return (
    <>
      <Example name="AlertStatuses" title="Statuses">
        Information, success, warning and error, with the names and icons of the toasts. Screen
        readers do not get the color or the icon, so say it in words too.
      </Example>
      <Example name="AlertActions" title="With an action">
        Offer what puts it right. The button goes below the words when there is no room.
      </Example>
      <Example name="AlertLater" title="One that appears">
        An alert that is part of the page is not announced. Give one that appears later the role
        alert when it is a problem, or status when it is not.
      </Example>
      <PropList<AlertProps, 'div'>
        element="div"
        items={{
          status: {
            type: "'info' | 'success' | 'warning' | 'error'",
            initial: "'info'",
            text: 'What it is about, which sets the icon and the color.',
          },
          title: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Says it in a few words, above the rest.',
          },
          actions: { type: 'ReactNode', initial: 'none', text: 'What can be done about it.' },
        }}
      />
    </>
  )
}
