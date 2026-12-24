import { type DialogProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Dialog.
 */
export function DialogPage() {
  return (
    <>
      <Example name="DialogDrawer" title="Drawer">
        A drawer comes from a side of the screen, and holds more than a dialog in the centre. Give
        the dialog a side, and the rest stays the same.
      </Example>
      <Example name="DialogSides" title="Sides of a drawer">
        It follows the pointer when it is dragged by its header, and closes past a third of its size
        or with a quick flick. At the start or the end, a finger can drag it from anywhere.
      </Example>
      <Example name="DialogConfirmation" title="Confirmation">
        Give the danger button an action and the close command. It waits for the action, and then
        closes the dialog. When the action fails, the dialog stays.
      </Example>
      <Example name="DialogForm" title="With a form">
        From a client component, open it with showModal and close it with close. The actions are
        outside the form, so the button that submits names it with form.
      </Example>
      <Example name="DialogLong" title="Long content">
        The content scrolls, and the title and the actions stay. On a narrow screen the dialog is a
        sheet from the bottom edge.
      </Example>
      <Example name="DialogSize" title="Small">
        For a short question. Use <code>large</code> for a form with columns, or a picture. A phone
        gives each of them all of its width.
      </Example>
      <PropList<DialogProps, 'dialog'>
        element="dialog"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How wide it can be: 360px, 480px or 720px. On a side it is 320px, 400px or 560px, and at the bottom 480px, 640px or 860px.',
          },
          title: {
            type: 'ReactNode',
            text: 'Names the dialog, and stays at the top while the content scrolls.',
          },
          side: {
            type: "'start' | 'end' | 'bottom'",
            initial: 'none, which is the centre',
            text: 'Makes it a drawer, which comes from that edge of the screen and can be dragged back.',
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
