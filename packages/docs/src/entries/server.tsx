import { renderToReadableStream } from '@vitejs/plugin-rsc/rsc/server'
import { catalogue } from 'docs:catalogue'
import { Document } from 'docs:components/Document'
import { getExample } from 'docs:examples'
import { pages, type Page } from 'docs:pages'
import { NotFoundPage } from 'docs:pages/NotFoundPage'
import { parsePath, toPayloadPath, toPreviewPath } from 'docs:payload'

/**
 * Shown when no page matches. Hosts serve its file, `404.html`.
 */
const notFound: Page = { path: '/404/', title: 'Not found', Content: NotFoundPage }

/**
 * Leaves out where each element was made. During development that was most
 * of the payload, and React and its developer tools go through all of it
 * before the page answers.
 */
const options = { filterStackFrame: () => false }

/**
 * Names of the examples that the gallery loads on scroll.
 */
const previews = catalogue.flatMap((group) => group.entries.map((entry) => entry.preview))

/**
 * Renders an example of the gallery to a React Server Components payload.
 * The prefix keeps its ids apart from those of the others.
 */
function renderPreview(name: string) {
  const { Preview } = getExample(name)

  return renderToReadableStream(<Preview />, { ...options, identifierPrefix: name })
}

/**
 * Renders a page to a React Server Components payload.
 */
function renderPayload(page: Page) {
  return renderToReadableStream(<Document page={page} />, options)
}

/**
 * Renders a page to HTML, in the environment that has the client
 * components.
 */
async function renderPage(page: Page) {
  const { renderHtml } = await import.meta.viteRsc.loadModule<typeof import('./html')>('ssr')

  return renderHtml(renderPayload(page), toPayloadPath(page.path))
}

/**
 * Answers a request during development.
 *
 * @param request - The incoming request.
 * @returns The HTML of the page, or its payload.
 */
export default async function handler(request: Request) {
  const { path, isPayload } = parsePath(new URL(request.url).pathname)
  const preview = previews.find((name) => toPreviewPath(name) === path)

  if (preview !== undefined && isPayload) {
    return new Response(renderPreview(preview), {
      headers: { 'content-type': 'text/x-component;charset=utf-8' },
    })
  }

  const page = pages.find((page) => page.path === path) ?? notFound
  const status = page === notFound && path !== notFound.path ? 404 : 200

  if (isPayload) {
    return new Response(renderPayload(page), {
      status,
      headers: { 'content-type': 'text/x-component;charset=utf-8' },
    })
  }

  return new Response(await renderPage(page), {
    status,
    headers: { 'content-type': 'text/html;charset=utf-8' },
  })
}

/**
 * Renders the files of the static site: the HTML and the payload of
 * every page, the payload of every preview, and `404.html`.
 *
 * @returns Each file, with its path relative to the output folder.
 */
export async function* renderFiles() {
  for (const page of [...pages, notFound]) {
    const html = page === notFound ? '/404.html' : `${page.path}index.html`

    yield { path: html, body: await new Response(await renderPage(page)).text() }
    yield {
      path: toPayloadPath(page.path),
      body: await new Response(renderPayload(page)).text(),
    }
  }

  for (const name of previews) {
    yield {
      path: toPayloadPath(toPreviewPath(name)),
      body: await new Response(renderPreview(name)).text(),
    }
  }
}

if (import.meta.hot) {
  import.meta.hot.accept()
}
