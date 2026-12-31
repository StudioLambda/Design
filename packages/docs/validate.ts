/**
 * Opens every page of the built site in a real browser and looks for what the
 * tests cannot see. Run `npm run build` first, then `npm run validate`, or
 * `npm run validate -- /components/menu/ /examples/` for a few paths.
 *
 * It checks each page
 * - in light and in dark, against the axe rules for WCAG 2.2 AA;
 * - at 320px, 768px and 1440px, and with text at twice its size, for anything
 *   that makes the page scroll sideways;
 * - with a long word in place of every text of an example, for anything that
 *   leaves its place;
 * - with every dialog, menu and popover open, one at a time;
 * - with reduced motion, for anything that still moves without an end;
 * - for errors in the console, such as a failed hydration.
 *
 * Once, it also gives the page many primary colors, and looks for text on them, at rest, under the
 * pointer and pressed, that cannot be read.
 *
 * It cannot judge how something looks, reads aloud or feels. The
 * `design-validation` skill has the rest.
 */
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { type AddressInfo } from 'node:net'
import { availableParallelism } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { globSync } from 'node:fs'
import { type AxeResults } from 'axe-core'
import { chromium, type Browser, type Page } from 'playwright-core'

const output = fileURLToPath(new URL('./dist/client', import.meta.url))
const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

/**
 * Rules of axe that are wrong about these pages, and why.
 */
const ignored = [
  // It reads the keys of a shortcut and the initials of an avatar, which screen readers skip.
  'label-content-name-mismatch',
  // The headers of a column of buttons have their name in `aria-label`, which screen readers say.
  'empty-table-header',
  // The example sites have their address after a hash, which it takes for a part of the page.
  'skip-link',
]

/**
 * Rules that count for a whole page, and not for an example inside one.
 */
const ignoredInExamples = [
  'heading-order',
  'landmark-unique',
  'landmark-no-duplicate-banner',
  'landmark-no-duplicate-contentinfo',
  'landmark-banner-is-top-level',
  'landmark-contentinfo-is-top-level',
]

/**
 * What is open now. A Toaster is a manual popover that is always open.
 */
const layers = 'dialog:open, [popover]:not([popover="manual"]):popover-open'

const contentTypes: Record<string, string> = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.rsc': 'text/x-component; charset=utf-8',
  '.svg': 'image/svg+xml',
}

/**
 * Serves the built files, as the host of the site does.
 */
const server = createServer(async function (request, response) {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost')
  const path = normalize(decodeURIComponent(pathname))
  const file = join(output, path.endsWith('/') ? `${path}index.html` : path)

  try {
    const body = await readFile(file)

    response.writeHead(200, { 'content-type': contentTypes[extname(file)] ?? 'text/plain' })
    response.end(body)
  } catch {
    response.writeHead(404)
    response.end()
  }
})

/**
 * Whether the page is an example site, with nothing of this one around it.
 */
function isSite(page: Page) {
  return /^\/examples\/[^/]+\/$/.test(new URL(page.url()).pathname)
}

/**
 * Runs axe in the page, on what is in view of a screen reader now.
 */
async function audit(page: Page, moment: string, hasLayer = false) {
  await page.evaluate(axe)

  // The example sites are whole pages. The others hold examples, which are pieces of one.
  // What is open is over the page, and in no landmark of it.
  const rules = [
    ...ignored,
    ...(hasLayer ? ['region'] : []),
    ...(isSite(page) ? [] : ignoredInExamples),
  ]
  const { violations } = await page.evaluate(function (rules) {
    const { axe } = window as unknown as { axe: { run: (options: object) => Promise<AxeResults> } }

    return axe.run({
      resultTypes: ['violations'],
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      rules: Object.fromEntries(rules.map((rule) => [rule, { enabled: false }])),
    })
  }, rules)

  return violations.flatMap(({ id, help, nodes }) =>
    nodes.map((node) => `${moment}: ${id}: ${help}: ${node.target.join(' ')}`)
  )
}

/**
 * Finds what is wider than the page, when the page scrolls sideways.
 */
async function findOverflow(page: Page, moment: string) {
  const culprits = await page.evaluate(function () {
    const { clientWidth, scrollWidth } = document.documentElement

    if (scrollWidth <= clientWidth) {
      return []
    }

    return [...document.body.querySelectorAll('*')]
      .filter((element) => element.getBoundingClientRect().right > clientWidth + 1)
      .slice(-1)
      .map((element) => `${element.tagName.toLowerCase()}.${element.getAttribute('class')}`)
      .concat(`${scrollWidth}px in ${clientWidth}px`)
  })

  return culprits.length === 0 ? [] : [`${moment}: scrolls sideways: ${culprits.join(', ')}`]
}

/**
 * Puts one long word in place of every text of the examples, as another
 * language would, and finds what no longer fits.
 */
async function findSpills(page: Page) {
  return page.evaluate(function () {
    const found = new Set<string>()

    for (const stage of document.querySelectorAll('main [data-example]')) {
      const walker = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT)

      while (walker.nextNode()) {
        const text = walker.currentNode as Text

        if (
          /[a-z]{3}/i.test(text.data) &&
          text.parentElement?.closest('style, script, svg, option, pre, code, textarea') === null
        ) {
          text.data = 'Benachrichtigungen'
        }
      }

      const edge = stage.getBoundingClientRect()

      for (const element of stage.querySelectorAll('*')) {
        const { left, right, width } = element.getBoundingClientRect()
        // A toast is over the whole window, and not in the example.
        const isShown =
          width > 3 &&
          element.closest('[popover]') === null &&
          element.checkVisibility({ opacityProperty: true })

        if (isShown && (right > edge.right + 1 || left < edge.left - 1)) {
          let parent = element.parentElement

          while (
            parent !== null &&
            parent !== stage &&
            getComputedStyle(parent).overflowX === 'visible'
          ) {
            parent = parent.parentElement
          }

          if (parent === stage) {
            found.add(
              `long words: leaves the example: ${element.tagName.toLowerCase()}.${element.getAttribute('class')}`
            )
          }
        }
      }
    }

    return [...found].slice(0, 5)
  })
}

/**
 * Waits until everything that enters has done so, and leaves alone what never ends.
 */
async function settle(page: Page) {
  await page.evaluate(async function () {
    await document.fonts.ready

    const ending = document
      .getAnimations()
      .filter(
        (animation) =>
          animation.timeline === document.timeline &&
          animation.effect?.getComputedTiming().endTime !== Infinity
      )

    await Promise.race([
      Promise.allSettled(ending.map((animation) => animation.finished)),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ])
  })
}

/**
 * Opens what each button on the page opens, and checks it while it is there.
 */
async function auditLayers(page: Page) {
  const found: string[] = []
  // The bar of the site is the same on every page, and that of an example site is its own.
  const scope = isSite(page) ? 'body' : 'main'
  const openers = page.locator(
    `${scope} button:is([popovertarget], [commandfor], [aria-haspopup]):visible:not([aria-disabled="true"])`
  )

  for (let index = 0; index < (await openers.count()); index += 1) {
    const opener = openers.nth(index)
    const name = (await opener.innerText()).trim() || (await opener.getAttribute('aria-label'))

    try {
      await opener.click({ timeout: 2000 })
    } catch {
      continue
    }

    await settle(page)

    if ((await page.locator(layers).count()) > 0) {
      found.push(...(await audit(page, `“${name}” open`, true)))
      found.push(...(await findOverflow(page, `“${name}” open`)))
    }

    for (let tries = 0; tries < 3; tries += 1) {
      await page.keyboard.press('Escape')
    }

    await settle(page)

    if ((await page.locator(layers).count()) > 0) {
      found.push(`“${name}” open: Escape does not close it`)
      await page.reload()
    }
  }

  return found
}

/**
 * Finds what moves without an end while the visitor asked for less motion.
 */
async function findMotion(page: Page) {
  return page.evaluate(function () {
    const moving = new Set(['translate', 'transform', 'scale', 'rotate'])

    return document
      .getAnimations()
      .filter(function (animation) {
        const effect = animation.effect as KeyframeEffect

        return (
          animation.timeline === document.timeline &&
          animation.playState === 'running' &&
          effect.getComputedTiming().endTime === Infinity &&
          effect.getKeyframes().some((frame) => Object.keys(frame).some((key) => moving.has(key)))
        )
      })
      .map((animation) => {
        const target = (animation.effect as KeyframeEffect).target

        return `reduced motion: still moves: ${target?.getAttribute('class')}`
      })
  })
}

/**
 * Checks one page in every way, and lists what is wrong with it.
 */
async function check(browser: Browser, url: string) {
  const found: string[] = []
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()

  page.setDefaultTimeout(30_000)
  page.on('pageerror', (error) => found.push(`error: ${error.message.split('\n')[0]}`))
  page.on('console', function (message) {
    if (message.type() === 'error') {
      found.push(`console: ${message.text().split('\n')[0]}`)
    }
  })

  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto(url, { waitUntil: 'networkidle' })
    await settle(page)
    found.push(...(await audit(page, colorScheme)))
  }

  found.push(...(await findMotion(page)))
  found.push(...(await auditLayers(page)))

  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(url, { waitUntil: 'networkidle' })
    found.push(...(await findOverflow(page, `${width}px`)))
  }

  await page.setViewportSize({ width: 390, height: 900 })
  await page.goto(url, { waitUntil: 'networkidle' })
  found.push(...(await findSpills(page)))
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: 'html { font-size: 200% }' })
  found.push(...(await findOverflow(page, 'text at 200%')))

  await context.close()

  return [...new Set(found)]
}

/**
 * Tries primary colors from all over sRGB, and lists those whose solid fill has a contrast
 * under 4.5:1 with its text, or with a surface while nothing is on it.
 */
async function findFaintSolids(browser: Browser, url: string) {
  const page = await browser.newPage()
  const found: string[] = []

  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.goto(url)

    const faint = await page.evaluate(function (theme) {
      const root = document.documentElement
      const probe = document.body.appendChild(document.createElement('i'))
      const canvas = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!
      const steps = [0, 51, 102, 153, 204, 255]

      function measure(color: string) {
        probe.style.background = color
        canvas.fillStyle = getComputedStyle(probe).backgroundColor
        canvas.fillRect(0, 0, 1, 1)

        const [red = 0, green = 0, blue = 0] = Array.from(
          canvas.getImageData(0, 0, 1, 1).data,
          (value) => (value <= 10 ? value / 3294.6 : ((value / 255 + 0.055) / 1.055) ** 2.4)
        )

        return 0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05
      }

      function compare(one: string, other: string) {
        const [first, second] = [measure(one), measure(other)]

        return Math.max(first, second) / Math.min(first, second)
      }

      const solid = 'var(--λ-color-solid)'
      const held = [85, 70].map(
        (part) => `color-mix(in srgb, ${solid} ${part}%, var(--λ-color-solid-shift))`
      )
      const surfaces = ['page', 'card', 'float'].map((name) => `var(--λ-color-${name})`)

      return steps
        .flatMap((red) =>
          steps.flatMap((green) => steps.map((blue) => `rgb(${red} ${green} ${blue})`))
        )
        .filter(function (primary) {
          root.style.setProperty('--λ-color-primary', primary)

          return (
            surfaces.some((surface) => compare(solid, surface) < 4.5) ||
            held.some((fill) => compare(fill, 'var(--λ-color-page)') < 4.5)
          )
        })
        .map((primary) => `${theme}: ${primary} is too faint as a primary color`)
    }, colorScheme)

    found.push(...faint)
  }

  await page.close()

  return found
}

/**
 * Pages inside an example site, which have no file of their own.
 */
const views = [
  '/examples/dashboard/#arrivals',
  '/examples/dashboard/#huts',
  '/examples/dashboard/#huts/la-pleta',
]

const asked = process.argv.slice(2)
const paths =
  asked.length > 0
    ? asked
    : globSync('**/index.html', { cwd: output })
        .map((file) => `/${file.slice(0, -'index.html'.length)}`)
        .concat(views)
        .sort()

if (paths.length === 0) {
  throw new Error('validate requires the built site: run `npm run build` first')
}

await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))

const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
const browser = await chromium.launch({ channel: 'chrome' })
const queue = [...paths]
const faint = await findFaintSolids(browser, `${origin}${paths[0]}`)
let total = faint.length

if (faint.length > 0) {
  console.log(faint.join('\n'))
}

async function work() {
  for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
    const found = await check(browser, `${origin}${path}`)

    total += found.length

    if (found.length > 0) {
      console.log(`\n${path}\n${found.map((line) => `  ${line}`).join('\n')}`)
    }
  }
}

await Promise.all(Array.from({ length: Math.min(6, availableParallelism()) }, work))
await browser.close()
server.close()

console.log(`\n${paths.length} pages, ${total} findings`)
process.exitCode = total === 0 ? 0 : 1
