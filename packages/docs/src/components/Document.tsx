import '@studiolambda/design/styles.css'
import 'docs:styles/site.css'
import { AppShell, Container, Link, Text } from '@studiolambda/design'
import { SiteHeader } from 'docs:components/SiteHeader'
import { SiteSearch } from 'docs:components/SiteSearch'
import { type Page } from 'docs:pages'
import styles from './Document.module.css'

/**
 * Turns on view transitions between pages. It is written into the HTML
 * because, from the stylesheet, Chrome aborted the transition into pages
 * that load a second stylesheet. Its type tells it from the transitions
 * of React inside a page.
 */
const pageTransitions =
  '@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; types: page } }'

/**
 * Names the one stage that both pages have, so that it moves from one to
 * the other. It is the stage of the deeper page, since the other is the way there. Every named stage is lifted out of the page as a picture fixed
 * to the screen, so naming all of them left rows behind on a scroll.
 *
 * It also ends the transition as soon as the visitor scrolls. The listeners
 * are not passive, so the page only starts to move once the pictures are
 * gone, even while React is busy. It is inline, to be there before the page
 * first shows.
 */
const pageTransition = `
const stageSheet = new CSSStyleSheet()
document.adoptedStyleSheets.push(stageSheet)
function nameStage(other) {
  if (!other) return
  const path = [new URL(other).pathname, location.pathname].toSorted((a, b) => b.length - a.length)[0]
  // A page such as /recipes/ is in the path of all of its stages.
  const isPiece = /^\\/(components|recipes)\\/[^/]+\\/$/.test(path)
  stageSheet.replaceSync(isPiece ? ':root:active-view-transition-type(page) [style*="--stage"][style*="' + path + '"] { view-transition-name: stage }' : '')
}
addEventListener('pageswap', function ({ viewTransition, activation }) {
  if (viewTransition) nameStage(activation?.entry.url)
})
addEventListener('pagereveal', function ({ viewTransition }) {
  if (!viewTransition) return
  nameStage(window.navigation?.activation?.from?.url)
  const listeners = new AbortController()
  const skip = () => viewTransition.skipTransition()
  viewTransition.ready.catch(() => {})
  viewTransition.finished.finally(() => listeners.abort())
  for (const type of ['wheel', 'touchmove', 'keydown'])
    addEventListener(type, skip, { passive: false, signal: listeners.signal })
})`

/**
 * Props for the Document component.
 */
export interface DocumentProps {
  /**
   * The page to show.
   */
  readonly page: Page
}

/**
 * Renders the whole HTML document around a page. Links are plain, so
 * every navigation loads a new document.
 *
 * @param props - The page to show.
 */
export function Document({ page }: DocumentProps) {
  const { path, Content, sidebar, isBare = false } = page

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0e0e0e" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <style>{pageTransitions}</style>
        <script dangerouslySetInnerHTML={{ __html: pageTransition }} />
        <title>{path === '/' ? 'λ Design' : `${page.title} · λ Design`}</title>
      </head>
      <body>
        {isBare ? (
          <Content />
        ) : (
          <>
            <AppShell
              width="app"
              gap="huge"
              navbar={<SiteHeader path={path} />}
              sidebar={sidebar}
              footer={
                <Container size="app" className={styles.footer}>
                  <Text size="small" tone="soft">
                    The look comes from <Link href="https://erik.cat">erik.cat</Link>.
                  </Text>
                </Container>
              }>
              <Content />
            </AppShell>
            <SiteSearch />
          </>
        )}
      </body>
    </html>
  )
}
