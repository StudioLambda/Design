import { useId, type ComponentProps, type ReactNode } from 'react'
import { Button } from 'design:components/Button'
import { DialogDrag } from 'design:components/DialogDrag'
import { DialogFallback } from 'design:components/DialogFallback'
import { Heading } from 'design:components/Heading'
import { Icon } from 'design:components/Icon'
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
   * How wide it can be: 360px for `small`, such as a question, 480px for
   * `medium` and 720px for `large`. At the start or the end it is 320px, 400px
   * or 560px, and at the bottom 480px, 640px or 860px. On a phone it takes the
   * width of the screen. Defaults to `medium`.
   *
   * @example
   * const view = <Dialog size="small" id="remove" title="Delete the booking?" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Names the dialog, on screen and for screen readers. It stays in
   * view while the content scrolls.
   *
   * @example
   * const view = <Dialog id="rename" title="Rename the project" />
   */
  readonly title: ReactNode

  /**
   * Makes it a drawer, which slides in from that edge of the screen and
   * can be dragged back to it. Use one for something longer, such as
   * filters or the details of a row. `start` is the left in a language
   * that is written to the right. Defaults to none, which is the centre.
   *
   * @example
   * const view = <Dialog id="filters" title="Filters" side="end">{filters}</Dialog>
   */
  readonly side?: 'start' | 'end' | 'bottom'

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
 * narrow screen, or with a `side` a drawer. It blurs the page behind it. The browser opens it,
 * holds the focus and gives it back, so it renders on the server. It
 * ships only a small script, for browsers without `command`.
 *
 * Open it with a button whose `command` is `show-modal`, or with
 * `showModal()` on its `ref`. Escape, a press outside and the close
 * button all fire `cancel` first, where a client component can call
 * `preventDefault()` to keep it open. Pass `closedby="closerequest"`
 * when a press outside should not close it.
 *
 * A drawer can be dragged by its header back to its edge, or from
 * anywhere with a finger when it is at the start or the end.
 *
 * To ask before something that cannot be undone, put a `danger` Button in
 * `actions` with an `action` and the `close` command. The dialog closes
 * once that is done.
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
 *
 * @example
 * const remove = (
 *   <Button variant="danger" action={removeProject} command="close" commandFor="remove">
 *     Delete
 *   </Button>
 * )
 * const view = <Dialog id="remove" title="Delete the project?" actions={remove} />
 */
export function Dialog({
  title,
  size = 'medium',
  side,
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
      data-side={side}
      data-size={size}
      {...props}>
      <div className={styles.header}>
        <Heading level={2} size="subhead" id={titleId} className={styles.title}>
          {title}
        </Heading>
        <Button
          label={closeLabel}
          command="request-close"
          commandFor={resolvedId}
          icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
        />
      </div>
      <div className={styles.body}>{children}</div>
      {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      <DialogFallback id={resolvedId} />
      {side !== undefined && <DialogDrag id={resolvedId} side={side} />}
    </dialog>
  )
}
