import { describe, it, vi, type TestContext } from 'vitest'
import { createToastStore, pickVisible } from 'design:components/toastStore'

/**
 * Creates a store for one test, on a clock that the test moves.
 */
function setup({ onTestFinished }: Pick<TestContext, 'onTestFinished'>) {
  vi.useFakeTimers()

  onTestFinished(function () {
    vi.useRealTimers()
  })

  const store = createToastStore()

  return { store, getToasts: () => store.getSnapshot().toasts }
}

describe('toast store', function () {
  it('changes the quick toast in place, with a full countdown', function ({
    expect,
    onTestFinished,
  }) {
    const { store, getToasts } = setup({ onTestFinished })

    store.show('Link copied')

    const [first] = getToasts()

    vi.advanceTimersByTime(4000)
    store.show('Post saved')

    expect(getToasts()).toHaveLength(1)
    expect(getToasts()[0]).toMatchObject({ title: 'Post saved', key: first?.key })

    vi.advanceTimersByTime(4000)
    expect(getToasts()).toHaveLength(1)

    vi.advanceTimersByTime(1000)
    expect(getToasts()).toHaveLength(0)
  })

  it('holds errors and actions, with a quick toast beside them', function ({
    expect,
    onTestFinished,
  }) {
    const { store, getToasts } = setup({ onTestFinished })

    store.show('Not saved', { status: 'error' })
    store.show('Post archived', { action: { label: 'Undo', async run() {} } })
    store.show('Link copied')

    expect(getToasts().map((toast) => toast.title)).toEqual([
      'Not saved',
      'Post archived',
      'Link copied',
    ])

    vi.advanceTimersByTime(60_000)

    expect(getToasts().map((toast) => toast.title)).toEqual(['Not saved', 'Post archived'])
  })

  it('counts the same message and keeps its id', function ({ expect, onTestFinished }) {
    const { store, getToasts } = setup({ onTestFinished })
    const id = store.show('Link copied')

    vi.advanceTimersByTime(4000)

    expect(store.show('Link copied')).toBe(id)
    expect(getToasts()).toHaveLength(1)
    expect(getToasts()[0]?.count).toBe(2)

    vi.advanceTimersByTime(4000)
    expect(getToasts()).toHaveLength(1)
  })

  it('goes on with the time left when every pause has ended', function ({
    expect,
    onTestFinished,
  }) {
    const { store, getToasts } = setup({ onTestFinished })

    store.show('Link copied')
    vi.advanceTimersByTime(3000)
    store.pause('pointer')
    store.pause('hidden')
    vi.advanceTimersByTime(60_000)
    store.resume('pointer')
    vi.advanceTimersByTime(60_000)
    expect(getToasts()).toHaveLength(1)

    store.resume('hidden')
    vi.advanceTimersByTime(1999)
    expect(getToasts()).toHaveLength(1)

    vi.advanceTimersByTime(1)
    expect(getToasts()).toHaveLength(0)
  })

  it('does not count down a toast that arrives during a pause', function ({
    expect,
    onTestFinished,
  }) {
    const { store, getToasts } = setup({ onTestFinished })

    store.pause('hidden')
    store.show('Link copied')
    vi.advanceTimersByTime(60_000)
    expect(getToasts()).toHaveLength(1)

    store.resume('hidden')
    vi.advanceTimersByTime(5000)
    expect(getToasts()).toHaveLength(0)
  })

  it('turns a promise into its result in place', async function ({ expect, onTestFinished }) {
    const { store, getToasts } = setup({ onTestFinished })
    const { promise, resolve } = Promise.withResolvers<number>()

    store.promise(promise, {
      loading: 'Uploading',
      success: (count) => `${count} files uploaded`,
      error: 'Not uploaded',
    })

    const [loading] = getToasts()

    store.show('Link copied')
    expect(getToasts()).toHaveLength(2)

    resolve(3)
    await promise

    expect(getToasts()).toHaveLength(1)
    expect(getToasts()[0]).toMatchObject({ title: '3 files uploaded', key: loading?.key })

    vi.advanceTimersByTime(5000)
    expect(getToasts()).toHaveLength(0)
  })

  it('holds the error of a promise that rejects', async function ({ expect, onTestFinished }) {
    const { store, getToasts } = setup({ onTestFinished })
    const pending = Promise.reject(new Error('Offline'))

    const returned = store.promise(pending, {
      loading: 'Uploading',
      success: 'Uploaded',
      error: (reason) => (reason instanceof Error ? reason.message : 'Not uploaded'),
    })

    await expect(returned).rejects.toThrow('Offline')
    vi.advanceTimersByTime(60_000)

    expect(getToasts()).toMatchObject([{ title: 'Offline', status: 'error' }])
  })

  it('updates progress without announcing or restarting anything', function ({
    expect,
    onTestFinished,
  }) {
    const { store, getToasts } = setup({ onTestFinished })
    const id = store.show('Uploading', { status: 'loading', progress: 0 })
    const quickId = store.show('Link copied')

    vi.advanceTimersByTime(4000)
    store.update(id, { progress: 0.5 })

    expect(getToasts()[0]?.progress).toBe(0.5)
    expect(store.getSnapshot().spokenId).toBe(quickId)

    vi.advanceTimersByTime(1000)
    expect(getToasts()).toHaveLength(1)
  })

  it('lets the next Toaster take over when the first one leaves', function ({
    expect,
    onTestFinished,
  }) {
    const { store } = setup({ onTestFinished })
    const first = {}
    const second = {}
    const unregister = store.register(first)

    store.register(second)
    expect(store.getSnapshot().toaster).toBe(first)

    unregister()
    expect(store.getSnapshot().toaster).toBe(second)
  })

  it('shows three at once, with the quick and the announced one among them', function ({
    expect,
    onTestFinished,
  }) {
    const { store } = setup({ onTestFinished })
    const getVisible = () => pickVisible(store.getSnapshot()).map((toast) => toast.title)

    const upload = store.show('Uploading', { status: 'loading' })

    store.show('First', { status: 'error' })
    store.show('Second', { status: 'error' })
    store.show('Third', { status: 'error' })
    expect(getVisible()).toEqual(['First', 'Second', 'Third'])

    store.show('Link copied')
    expect(getVisible()).toEqual(['Second', 'Third', 'Link copied'])

    store.update(upload, { title: 'Not uploaded', status: 'error' })
    expect(getVisible()).toEqual(['Not uploaded', 'Third', 'Link copied'])
  })
})
