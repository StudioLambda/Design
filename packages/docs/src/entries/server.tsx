import { renderToReadableStream } from '@vitejs/plugin-rsc/rsc/server'
import { Document } from 'docs:components/Document'
import { pages, type Page } from 'docs:pages'
import { NotFoundPage } from 'docs:pages/NotFoundPage'
import { parsePath, toPayloadPath } from 'docs:payload'

/**
 * Shown when no page matches. Hosts serve its file, `404.html`.
 */
const notFound: Page = { path: '/404/', title: 'Not found', Content: NotFoundPage }

/**
 * Renders a page to a React Server Components payload.
 */
function renderPayload(page: Page) {
  return renderToReadableStream(<Document page={page} />)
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
 * every page, plus `404.html`.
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
}

if (import.meta.hot) {
  import.meta.hot.accept()
}
