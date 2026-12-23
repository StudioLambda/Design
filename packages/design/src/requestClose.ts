/**
 * Closes a dialog unless a `cancel` handler prevents it, as Escape does.
 *
 * @param dialog - The dialog, which may be closed already.
 *
 * @example
 * requestClose(dialog)
 */
export function requestClose(dialog: HTMLDialogElement) {
  if (!dialog.open) {
    return
  }

  if (typeof dialog.requestClose === 'function') {
    dialog.requestClose()
  } else if (dialog.dispatchEvent(new Event('cancel', { cancelable: true }))) {
    dialog.close()
  }
}
