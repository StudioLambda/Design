'use client'

import { type CSSProperties } from 'react'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { Spinner } from 'design:components/Spinner'
import styles from './FileUploadItem.module.css'

/**
 * A file in the list of a FileUpload.
 */
export interface Upload {
  /**
   * Tells it from another file with the same name.
   */
  readonly id: string

  /**
   * The file itself.
   */
  readonly file: File

  /**
   * Why it was not accepted, if it was not.
   */
  readonly error: string | undefined

  /**
   * How its upload goes. Without an action it stays `ready`.
   */
  readonly status: 'ready' | 'uploading' | 'done' | 'failed'

  /**
   * Address of the picture, for an image.
   */
  readonly preview?: string | undefined

  /**
   * How far the upload is, from 0 to 1, when that is known.
   */
  readonly progress?: number | undefined
}

/**
 * Props for the FileUploadItem component.
 */
export interface FileUploadItemProps {
  /**
   * The file and how its upload goes.
   */
  readonly upload: Upload

  /**
   * Language of the size.
   */
  readonly locale: string

  /**
   * Name of the button that removes it, before the name of the file.
   */
  readonly removeLabel: string

  /**
   * Name of the button that uploads it again, before the name of the file.
   */
  readonly retryLabel: string

  /**
   * What to say when the upload was rejected.
   */
  readonly failedLabel: string

  /**
   * Called when the button to remove it is pressed.
   */
  readonly onRemove: () => void

  /**
   * Called when the button to upload it again is pressed.
   */
  readonly onRetry: () => void
}

/**
 * Renders one file of a FileUpload. It is internal.
 *
 * @param props - The file, the labels and the two handlers.
 */
export function FileUploadItem({
  upload: { file, error, status, preview, progress },
  locale,
  removeLabel,
  retryLabel,
  failedLabel,
  onRemove,
  onRetry,
}: FileUploadItemProps) {
  const problem = error ?? (status === 'failed' ? failedLabel : undefined)

  return (
    <div className={styles.root}>
      <span className={styles.picture}>
        {preview === undefined ? (
          <Icon path="M10.5 2.5H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6l-3.5-3.5ZM10.5 2.5V6H14" />
        ) : (
          // Once it is drawn, the browser no longer needs the address.
          <img
            className={styles.image}
            src={preview}
            alt=""
            onLoad={() => URL.revokeObjectURL(preview)}
          />
        )}
      </span>
      <span className={styles.words}>
        <span className={styles.name}>{file.name}</span>
        <span className={styles.detail} data-problem={problem === undefined ? undefined : true}>
          {problem ?? formatSize(file.size, locale)}
        </span>
      </span>
      {status === 'uploading' && progress === undefined && <Spinner />}
      {status === 'done' && (
        <span className={styles.done}>
          <Icon path="m4 9.5 3.5 3.5L14 5.5" />
        </span>
      )}
      <span className={styles.buttons}>
        {status === 'failed' && (
          <IconButton
            label={`${retryLabel} ${file.name}`}
            icon={<Icon path="M14.5 9a5.5 5.5 0 1 1-1.6-3.9L14.5 6.7M14.5 3v3.7h-3.7" />}
            onClick={onRetry}
          />
        )}
        <IconButton
          label={`${removeLabel} ${file.name}`}
          icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
          onClick={onRemove}
        />
      </span>
      {progress !== undefined && status === 'uploading' && (
        <span
          className={styles.progress}
          style={{ '--_progress': progress } as CSSProperties}
          role="progressbar"
          aria-label={file.name}
          aria-valuenow={Math.round(progress * 100)}
        />
      )}
    </div>
  )
}

/**
 * Writes a size in the largest unit that keeps it at one or more.
 */
function formatSize(bytes: number, locale: string) {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte']
  const power = Math.min(Math.floor(Math.log10(Math.max(bytes, 1)) / 3), units.length - 1)

  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[power],
    maximumFractionDigits: 1,
  }).format(bytes / 1000 ** power)
}
