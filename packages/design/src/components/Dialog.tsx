import { useId, type ComponentProps, type ReactNode } from 'react'
import { DialogFallback } from 'design:components/DialogFallback'
import { Heading } from 'design:components/Heading'
import { IconButton } from 'design:components/IconButton'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Dialog.module.css'

/**
 * Props for the Dialog component, extending the native `dialog`
 * attributes, including `ref`. Give it an `id`, which is what a button
 * names to open it.
 *
 * @example
 * const props: DialogProps = { id: 'rename', title: 'Rename the project' }
 * const view = <Dialog {...props} />
 */
export interface DialogProps extends Omit<ComponentProps<'dialog'>, 'title'> {
  /**
   * Names the dialog, on screen and for screen readers. It stays in
   * view while the content scrolls.
   *
   * @example
   * const view = <Dialog id="rename" title="Rename the project" />
   */
  readonly title: ReactNode

  /**
   * Buttons at the bottom, which stay in view while the content
   * scrolls. They are outside `children`, so a button that submits a
   * form in there names it with `form`.
   *
   * @example
   * const save = <Button type="submit" form="rename-form">Save</Button>
   * const view = <Dialog id="rename" title="Rename the project" actions={save} />
   */
  readonly actions?: ReactNode

  /**
   * Accessible name of the button that closes the dialog. Set it when
   * the app is not in English. Defaults to `Close`.
   *
   * @example
   * const view = <Dialog id="rename" title="Canvia el nom" closeLabel="Tanca" />
   */
  readonly closeLabel?: string
}

/**
 * Renders a modal dialog, which is a sheet from the bottom edge on a
 * narrow screen. It blurs the page behind it. The browser opens it,
 * holds the focus and gives it back, so it renders on the server. It
 * ships only a small script, for browsers without `command`.
 *
 * Open it with a button whose `command` is `show-modal`, or with
 * `showModal()` on its `ref`. Escape, a press outside and the close
 * button all fire `cancel` first, where a client component can call
 * `preventDefault()` to keep it open. Pass `closedby="closerequest"`
 * when a press outside should not close it.
 *
 * @param props - Native `dialog` attributes, the title and the actions.
 *
 * @example
 * const view = (
 *   <>
 *     <Button command="show-modal" commandFor="terms">Read the terms</Button>
 *     <Dialog id="terms" title="Terms">Be kind.</Dialog>
 *   </>
 * )
 */
export function Dialog({
  title,
  actions,
  closeLabel = 'Close',
  id,
  className,
  children,
  ...props
}: DialogProps) {
  const titleId = useId()
  const ownId = useId()
  const resolvedId = id ?? ownId

  return (
    <dialog
      id={resolvedId}
      className={joinClassNames(styles.root, className)}
      closedby="any"
      aria-labelledby={titleId}
      {...props}>
      <div className={styles.header}>
        <Heading level={2} size="subhead" id={titleId} className={styles.title}>
          {title}
        </Heading>
        <IconButton
          label={closeLabel}
          command="request-close"
          commandFor={resolvedId}
          icon={
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <path d="m4.5 4.5 9 9m0-9-9 9" />
            </svg>
          }
        />
      </div>
      <div className={styles.body}>{children}</div>
      {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      <DialogFallback id={resolvedId} />
    </dialog>
  )
}
