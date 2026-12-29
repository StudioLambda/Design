import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { MotionGlobalConfig } from 'motion/react'
import { FileUpload, type FileUploadOptions } from 'design:components/FileUpload'
import { mount } from 'design:test-helpers'

// happy-dom cannot animate. The files that leave are gone at once.
MotionGlobalConfig.skipAnimations = true

const report = new File(['report'], 'report.pdf', { type: 'application/pdf' })
const notes = new File(['some notes'], 'notes.txt', { type: 'text/plain' })

/**
 * An upload that the test settles, one for each call of the action.
 */
interface Call extends FileUploadOptions, PromiseWithResolvers<void> {
  readonly file: File
}

function createAction() {
  const calls: Call[] = []

  function action(file: File, options: FileUploadOptions) {
    const call = { file, ...options, ...Promise.withResolvers<void>() }

    calls.push(call)

    return call.promise
  }

  return { action, calls }
}

function getInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input[type="file"]')!
}

function getButton(container: HTMLElement, label: string) {
  return container.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)
}

function getSentNames(container: HTMLElement) {
  return [...(getInput(container).files ?? [])].map((file) => file.name)
}

async function choose(container: HTMLElement, ...files: readonly File[]) {
  const transfer = new DataTransfer()

  for (const file of files) {
    transfer.items.add(file)
  }

  await act(async function () {
    getInput(container).files = transfer.files
    getInput(container).dispatchEvent(new Event('change', { bubbles: true }))
  })
}

async function click(button: HTMLButtonElement | null) {
  await act(async function () {
    button?.click()
  })
}

describe('FileUpload', function () {
  it('cancels the upload of a file that is removed, and no other', async function ({
    expect,
    onTestFinished,
  }) {
    const { action, calls } = createAction()
    const onChange = vi.fn<(files: readonly File[]) => void>()
    const container = mount(<FileUpload action={action} onChange={onChange} multiple />, {
      onTestFinished,
    })

    await choose(container, report, notes)

    expect(calls.map((call) => call.file)).toEqual([report, notes])

    await click(getButton(container, 'Remove report.pdf'))

    expect(calls.map((call) => call.signal.aborted)).toEqual([true, false])
    expect(onChange).toHaveBeenLastCalledWith([notes])
    expect(document.activeElement).toBe(getInput(container))

    // The rejection of a cancelled upload is not a failure to show.
    await act(async function () {
      calls[0]?.reject(new Error('aborted'))
    })

    expect(getButton(container, 'Try again report.pdf')).toBeNull()
  })

  it('offers to try again after a failure, with a new signal and progress', async function ({
    expect,
    onTestFinished,
  }) {
    const { action, calls } = createAction()
    const container = mount(<FileUpload action={action} />, { onTestFinished })

    await choose(container, report)

    await act(async function () {
      calls[0]?.onProgress(0.5)
    })

    expect(container.querySelector('[aria-label="report.pdf"]')).not.toBeNull()

    await act(async function () {
      calls[0]?.reject(new Error('offline'))
    })

    expect(container.querySelector('li')?.textContent).toContain('Not uploaded')

    await click(getButton(container, 'Try again report.pdf'))

    expect(calls).toHaveLength(2)
    expect(calls[1]?.file).toBe(report)
    expect(calls[1]?.signal).not.toBe(calls[0]?.signal)
    expect(container.querySelector('li')?.textContent).not.toContain('Not uploaded')
    expect(getButton(container, 'Try again report.pdf')).toBeNull()

    // The old progress does not count for the new upload.
    expect(container.querySelector('[aria-label="report.pdf"]')).toBeNull()

    await act(async function () {
      calls[1]?.resolve()
    })

    expect(container.querySelector('li')?.textContent).not.toContain('Not uploaded')
    expect(getButton(container, 'Try again report.pdf')).toBeNull()
  })

  it('can cancel an upload that was tried again', async function ({ expect, onTestFinished }) {
    const { action, calls } = createAction()
    const container = mount(<FileUpload action={action} />, { onTestFinished })

    await choose(container, report)

    await act(async function () {
      calls[0]?.reject(new Error('offline'))
    })

    await click(getButton(container, 'Try again report.pdf'))
    await click(getButton(container, 'Remove report.pdf'))

    expect(calls[1]?.signal.aborted).toBe(true)
  })

  it('cancels the upload when another file takes its place', async function ({
    expect,
    onTestFinished,
  }) {
    const { action, calls } = createAction()
    const onChange = vi.fn<(files: readonly File[]) => void>()
    const container = mount(<FileUpload action={action} onChange={onChange} />, { onTestFinished })

    await choose(container, report)
    await choose(container, notes)

    expect(calls.map((call) => call.signal.aborted)).toEqual([true, false])
    expect(onChange.mock.calls).toEqual([[[report]], [[notes]]])
  })

  it('cancels every upload when the form is reset', async function ({ expect, onTestFinished }) {
    const { action, calls } = createAction()
    const container = mount(
      <form>
        <FileUpload action={action} multiple />
      </form>,
      { onTestFinished }
    )

    await choose(container, report, notes)

    await act(async function () {
      container.querySelector('form')?.reset()
    })

    expect(calls.map((call) => call.signal.aborted)).toEqual([true, true])
  })

  it('says why a file is not accepted, and never uploads it', async function ({
    expect,
    onTestFinished,
  }) {
    const { action, calls } = createAction()
    const onChange = vi.fn<(files: readonly File[]) => void>()
    const image = new File(['a larger one'], 'photo.png', { type: 'image/png' })
    const container = mount(
      <FileUpload
        action={action}
        onChange={onChange}
        accept=".pdf,image/*"
        maxSize={report.size}
        multiple
      />,
      { onTestFinished }
    )

    await choose(container, report, notes, image)

    const items = [...container.querySelectorAll('li')].map((item) => item.textContent)

    expect(items[1]).toContain('This type is not accepted')
    expect(items[2]).toContain('Too large')
    expect(calls.map((call) => call.file)).toEqual([report])
    expect(onChange.mock.calls).toEqual([[[report]]])
  })

  it('leaves the accepted files to the form when there is no action', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(files: readonly File[]) => void>()
    const container = mount(
      <FileUpload name="files" maxSize={notes.size} onChange={onChange} multiple required />,
      { onTestFinished }
    )
    const large = new File(['x'.repeat(notes.size + 1)], 'large.txt')

    expect(getInput(container).required).toBe(true)

    await choose(container, report)
    await choose(container, notes, large)

    expect(getInput(container).name).toBe('files')
    expect(getSentNames(container)).toEqual(['report.pdf', 'notes.txt'])

    // Closing the picker without a choice clears the native input.
    await choose(container)

    expect(getSentNames(container)).toEqual(['report.pdf', 'notes.txt'])
    expect(onChange).toHaveBeenCalledTimes(2)

    await click(getButton(container, 'Remove report.pdf'))

    expect(getSentNames(container)).toEqual(['notes.txt'])
  })
})
