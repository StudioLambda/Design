'use client'

import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import {
  use,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type DragEvent,
  type ReactNode,
} from 'react'
import { acceptsFile } from 'design:acceptsFile'
import { FieldContext } from 'design:components/FieldContext'
import { FileUploadItem, type Upload } from 'design:components/FileUploadItem'
import { Icon } from 'design:components/Icon'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import { glide } from 'design:springs'
import styles from './FileUpload.module.css'

/**
 * What an upload action gets beside the file.
 *
 * @example
 * const upload = (file: File, { signal }: FileUploadOptions) => send(file, signal)
 */
export interface FileUploadOptions {
  /**
   * Aborts when the file is removed while it uploads.
   *
   * @example
   * await fetch('/files', { method: 'POST', body: file, signal })
   */
  readonly signal: AbortSignal

  /**
   * Shows how far the upload is, from 0 to 1. Without it a spinner shows.
   *
   * @example
   * onProgress(sent / file.size)
   */
  readonly onProgress: (progress: number) => void
}

/**
 * Props for the FileUpload component, extending the native input
 * attributes, including `ref`. `accept` and `multiple` work as they do
 * there, and count for dropped files as well.
 *
 * @example
 * const props: FileUploadProps = { name: 'photos', accept: 'image/*', multiple: true }
 * const view = <FileUpload {...props} />
 */
export interface FileUploadProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'children'
> {
  /**
   * Uploads one file as soon as it is chosen. The files upload at the
   * same time, each with its own progress. A rejection does not reach the
   * error boundary: that file says so, and offers to try again. Without
   * an action, the files go with the form.
   *
   * It gets a signal and a function, so it has to be a client function.
   * That one can call a Server Function with the file.
   *
   * @example
   * const view = <FileUpload action={(file, { signal }) => send(file, signal)} multiple />
   */
  readonly action?: (file: File, options: FileUploadOptions) => Promise<void>

  /**
   * Called with the files that are listed, when one is added or removed.
   * Those that were not accepted do not count.
   *
   * @example
   * const view = <FileUpload onChange={(files) => setCount(files.length)} />
   */
  readonly onChange?: (files: readonly File[]) => void

  /**
   * The largest file accepted, in bytes. Defaults to any size.
   *
   * @example
   * const view = <FileUpload maxSize={5_000_000} />
   */
  readonly maxSize?: number

  /**
   * What the area says. Defaults to `Drop files here, or choose them`.
   *
   * @example
   * const view = <FileUpload prompt="Deixa anar els fitxers aquí" />
   */
  readonly prompt?: ReactNode

  /**
   * Language of the sizes. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <FileUpload locale="ca" />
   */
  readonly locale?: string

  /**
   * Accessible name of the button that removes a file, read before its
   * name. It also cancels the upload. Defaults to `Remove`.
   *
   * @example
   * const view = <FileUpload removeLabel="Treu" />
   */
  readonly removeLabel?: string

  /**
   * Accessible name of the button that uploads again, read before the
   * name of the file. Defaults to `Try again`.
   *
   * @example
   * const view = <FileUpload retryLabel="Torna-ho a provar" />
   */
  readonly retryLabel?: string

  /**
   * Said of a file whose upload was rejected. Defaults to `Not uploaded`.
   *
   * @example
   * const view = <FileUpload failedLabel="No s’ha pujat" />
   */
  readonly failedLabel?: string

  /**
   * Said of a file over `maxSize`. Defaults to `Too large`.
   *
   * @example
   * const view = <FileUpload tooLargeLabel="Massa gran" />
   */
  readonly tooLargeLabel?: string

  /**
   * Said of a file that `accept` leaves out. Defaults to
   * `This type is not accepted`.
   *
   * @example
   * const view = <FileUpload wrongTypeLabel="Aquest tipus no s’accepta" />
   */
  readonly wrongTypeLabel?: string
}

/**
 * Renders an area to drop files on, or to press and choose them, with a
 * list of those that are there. A native file input fills the area, so
 * the drop, the keys and the submission come from the browser.
 *
 * Name it with a `Field` or `aria-label`. `className` and `style` go on
 * the element around the area and the list.
 *
 * @param props - Native input attributes, the action and the limits.
 *
 * @example
 * const view = <Field label="Photos" name="photos"><FileUpload accept="image/*" multiple /></Field>
 */
export function FileUpload({
  action,
  onChange,
  maxSize = Infinity,
  prompt = 'Drop files here, or choose them',
  locale = 'en',
  removeLabel = 'Remove',
  retryLabel = 'Try again',
  failedLabel = 'Not uploaded',
  tooLargeLabel = 'Too large',
  wrongTypeLabel = 'This type is not accepted',
  className,
  style,
  name,
  ...props
}: FileUploadProps) {
  const field = use(FieldContext)
  const listId = useId()
  const rootReference = useRef<HTMLDivElement>(null)
  const controllers = useRef(new Map<string, AbortController>())
  const [uploads, setUploads] = useState<readonly Upload[]>([])
  const [isOver, setIsOver] = useState(false)

  useFormReset(rootReference, function () {
    for (const controller of controllers.current.values()) {
      controller.abort()
    }

    setUploads([])
  })

  /**
   * Leaves the good files in the native input, which is what the form
   * sends, and gives them back.
   */
  function fillInput(next: readonly Upload[]) {
    const files = next.filter(({ error }) => error === undefined).map(({ file }) => file)
    const input = rootReference.current?.querySelector('input')
    const transfer = new DataTransfer()

    // With an action they were sent already, and the same one can be chosen again.
    for (const file of action === undefined ? files : []) {
      transfer.items.add(file)
    }

    if (input) {
      input.files = transfer.files
    }

    return files
  }

  function changeUploads(next: readonly Upload[]) {
    const files = fillInput(next)

    setUploads(next)
    onChange?.(files)
  }

  function updateUpload(id: string, change: Partial<Upload>) {
    setUploads((all) => all.map((upload) => (upload.id === id ? { ...upload, ...change } : upload)))
  }

  async function start({ id, file }: Upload) {
    if (action === undefined) {
      return
    }

    const controller = new AbortController()
    const { signal } = controller

    controllers.current.set(id, controller)
    updateUpload(id, { status: 'uploading', progress: undefined })

    try {
      await action(file, { signal, onProgress: (progress) => updateUpload(id, { progress }) })
      updateUpload(id, { status: 'done' })
    } catch {
      updateUpload(id, { status: 'failed' })
    }

    controllers.current.delete(id)
  }

  function getError(file: File) {
    if (!acceptsFile(file, props.accept)) {
      return wrongTypeLabel
    }

    return file.size > maxSize ? tooLargeLabel : undefined
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const added = [...(event.currentTarget.files ?? [])].map(function (file): Upload {
      const error = getError(file)
      const isImage = file.type.startsWith('image/') && error === undefined

      return {
        id: crypto.randomUUID(),
        file,
        error,
        status: 'ready',
        preview: isImage ? URL.createObjectURL(file) : undefined,
      }
    })

    // Closing the picker without a choice clears the native input, and not the list.
    if (added.length === 0) {
      fillInput(uploads)

      return
    }

    if (props.multiple) {
      changeUploads([...uploads, ...added])
    } else {
      for (const controller of controllers.current.values()) {
        controller.abort()
      }

      changeUploads(added)
    }

    for (const upload of added) {
      if (upload.error === undefined) {
        void start(upload)
      }
    }
  }

  function remove(id: string) {
    controllers.current.get(id)?.abort()
    changeUploads(uploads.filter((upload) => upload.id !== id))
    rootReference.current?.querySelector('input')?.focus()
  }

  function onDragOver(event: DragEvent) {
    setIsOver(event.dataTransfer.types.includes('Files') && !props.disabled)
  }

  function onDragEnd() {
    setIsOver(false)
  }

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <div ref={rootReference} className={joinClassNames(styles.root, className)} style={style}>
        <div
          className={styles.area}
          data-over={isOver || undefined}
          onDragOver={onDragOver}
          onDragLeave={onDragEnd}
          onDrop={onDragEnd}>
          <input
            {...field?.control}
            {...props}
            type="file"
            className={styles.input}
            // With an action, the form has nothing left to send.
            name={action === undefined ? (name ?? field?.control.name) : undefined}
            required={(props.required ?? field?.control.required) && uploads.length === 0}
            aria-controls={listId}
            onChange={onInput}
          />
          <span className={styles.icon}>
            <Icon path="M9 12V3.5M5.5 7 9 3.5 12.5 7M3 11.5V13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1.5" />
          </span>
          <span>{prompt}</span>
        </div>
        <ul id={listId} className={styles.list} aria-live="polite">
          <AnimatePresence initial={false}>
            {uploads.map((upload) => (
              <motion.li
                key={upload.id}
                className={styles.item}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}>
                <FileUploadItem
                  upload={upload}
                  locale={locale}
                  removeLabel={removeLabel}
                  retryLabel={retryLabel}
                  failedLabel={failedLabel}
                  onRemove={() => remove(upload.id)}
                  onRetry={() => void start(upload)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </MotionConfig>
  )
}
