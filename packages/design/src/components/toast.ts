'use client'

import { createToastStore } from 'design:components/toastStore'

/**
 * The store of the app, which every Toaster reads.
 */
export const toastStore = createToastStore()

/**
 * Shows a short message in the Toaster and returns its `id`. Call it
 * from client code, such as an event handler or an action. The server
 * cannot, and has to return the message instead.
 *
 * A new message changes the one on screen in place. One that is held,
 * such as an error or one with an action, keeps its place until it is
 * dismissed. The same message again shows a count.
 *
 * - `toast.update(id, changes)` changes some of a toast, such as its
 *   `title` or `progress`, and nothing once it is gone.
 * - `toast.dismiss(id)` removes one, and `toast.dismiss()` all of them.
 * - `toast.promise(promise, messages)` shows a promise while it loads and
 *   then its result, and returns that promise. A rejection counts as
 *   handled.
 *
 * @param title - What happened, in a few words.
 * @param options - The status, a second line, a button and the duration.
 * @returns The `id` to update or dismiss it with.
 *
 * @example
 * toast('Link copied', { status: 'success' })
 *
 * @example
 * const id = toast('Uploading', { status: 'loading', progress: 0 })
 * toast.update(id, { progress: 0.5 })
 *
 * @example
 * toast.promise(publish(), {
 *   loading: 'Publishing',
 *   success: 'Post published',
 *   error: 'Your post was not published',
 * })
 */
export const toast = Object.assign(toastStore.show, {
  update: toastStore.update,
  dismiss: toastStore.dismiss,
  promise: toastStore.promise,
})
