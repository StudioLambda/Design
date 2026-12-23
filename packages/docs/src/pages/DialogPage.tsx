import { type DialogProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Dialog.
 */
export function DialogPage() {
  return (
    <>
      <Example name="DialogForm" title="With a form">
        From a client component, open it with showModal and close it with close. The actions are
        outside the form, so the button that submits names it with form.
      </Example>
      <Example name="DialogLong" title="Long content">
        The content scrolls, and the title and the actions stay. On a narrow screen the dialog is a
        sheet from the bottom edge.
      </Example>
      <PropList<DialogProps, 'dialog'>
        element="dialog"
        items={{
          title: {
            type: 'ReactNode',
            text: 'Names the dialog, and stays at the top while the content scrolls.',
          },
          actions: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Buttons at the bottom, which stay in view while the content scrolls.',
          },
          closeLabel: {
            type: 'string',
            initial: "'Close'",
            text: 'Accessible name of the button that closes it. Set it when the app is not in English.',
          },
        }}
      />
    </>
  )
}
