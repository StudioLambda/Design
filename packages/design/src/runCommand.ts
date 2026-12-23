import { requestClose } from 'design:requestClose'

/**
 * Does to a dialog what a button with a `command` does, from a script.
 * For a command that has to wait, and for browsers that do not know the
 * attribute.
 *
 * @param dialog - The dialog that `commandfor` names.
 * @param command - The command, such as `close`.
 *
 * @example
 * runCommand(dialog, 'close')
 */
export function runCommand(dialog: HTMLDialogElement, command: string | null | undefined) {
  if (command === 'show-modal' && !dialog.open) {
    dialog.showModal()
  } else if (command === 'close') {
    dialog.close()
  } else if (command === 'request-close') {
    requestClose(dialog)
  }
}
