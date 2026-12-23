import { requestClose } from 'design:requestClose'

/**
 * Does what a button with a `command` does to its element, from a
 * script. For a command that has to wait, and for browsers that do not
 * know the attribute. A command of the app itself reaches the element as
 * the native `command` event, where the browser has one.
 *
 * @param target - The element that `commandfor` names.
 * @param command - The command, such as `close`.
 * @param source - The button, which the event reports.
 *
 * @example
 * runCommand(dialog, 'close', button)
 */
export function runCommand(target: Element, command: string, source: Element) {
  if (command.startsWith('--')) {
    if ('CommandEvent' in globalThis) {
      target.dispatchEvent(new CommandEvent('command', { command, source, cancelable: true }))
    }

    return
  }

  if (!(target instanceof HTMLDialogElement)) {
    return
  }

  if (command === 'show-modal' && !target.open) {
    target.showModal()
  } else if (command === 'close') {
    target.close()
  } else if (command === 'request-close') {
    requestClose(target)
  }
}
