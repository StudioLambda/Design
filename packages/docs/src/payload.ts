/**
 * File name of the React Server Components payload of a page. It sits
 * next to the `index.html` of that page.
 */
const file = 'index.rsc'

/**
 * Builds the address of the payload that belongs to a page.
 *
 * @param path - Path of the page, with or without a trailing slash.
 * @returns The path of its payload.
 *
 * @example
 * toPayloadPath('/components/button/') // '/components/button/index.rsc'
 */
export function toPayloadPath(path: string) {
  return path.endsWith('/') ? `${path}${file}` : `${path}/${file}`
}

/**
 * Builds the path of an example that loads on its own. It has a payload
 * and no page.
 *
 * @param name - Name of the example, as in `examples/`.
 * @returns The path, with a trailing slash.
 *
 * @example
 * toPreviewPath('ButtonPreview') // '/previews/ButtonPreview/'
 */
export function toPreviewPath(name: string) {
  return `/previews/${name}/`
}

/**
 * Splits a requested path into the page it is about and whether it asks
 * for the payload or for the HTML.
 *
 * @param path - Path of the request.
 * @returns The page path, always with a trailing slash.
 *
 * @example
 * parsePath('/components/button') // { path: '/components/button/', isPayload: false }
 */
export function parsePath(path: string) {
  if (path.endsWith(`/${file}`)) {
    return { path: path.slice(0, -file.length), isPayload: true }
  }

  return { path: path.endsWith('/') ? path : `${path}/`, isPayload: false }
}
