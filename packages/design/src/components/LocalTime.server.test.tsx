// @vitest-environment node
import { describe, it, vi } from 'vitest'
import { renderToReadableStream } from 'react-dom/server'
import { LocalTime } from 'design:components/LocalTime'

describe.concurrent('LocalTime on the server', function () {
  it('writes the date when the locale and the time zone are known', async function ({ expect }) {
    const onBrowserBailout = vi.fn<() => void>()

    const stream = await renderToReadableStream(
      <LocalTime value="2026-12-23T23:30:00Z" locale="en-GB" timeZone="Europe/Madrid" />,
      { onBrowserBailout }
    )

    const html = await new Response(stream).text()

    expect(html).toContain('dateTime="2026-12-23T23:30:00.000Z"')
    expect(html).toContain('24 Dec 2026, 00:30')
    expect(onBrowserBailout).not.toHaveBeenCalled()
  })

  it('leaves the fallback when only the browser knows the locale', async function ({ expect }) {
    const stream = await renderToReadableStream(
      <LocalTime value={0} timeZone="UTC" fallback="--:--" />
    )

    const html = await new Response(stream).text()

    expect(html).toContain('--:--')
    expect(html).not.toContain('<time')
  })
})
