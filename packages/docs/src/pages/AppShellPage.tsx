import { type AppShellProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of AppShell.
 */
export function AppShellPage() {
  return (
    <>
      <Example name="AppShellNarrow" title="In a narrow space">
        Under 40rem the brand stays at the top and the links open as a sheet, and under 56rem the
        panel goes below the page. The width is that of the shell, so it works in part of a window
        too.
      </Example>
      <Example name="AppShellNavbar" isWide title="With a bar">
        A site has a Header at the top, and its Sidebar has no brand. An app does not need the bar:
        its Sidebar holds everything, as in the <a href="/examples/dashboard/">booking desk</a>.
      </Example>
      <PropList<AppShellProps, 'div'>
        element="div"
        items={{
          navbar: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'The bar at the top, a Header. It stays in view.',
          },
          sidebar: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'The navigation at the side, a Sidebar. It stays in view.',
          },
          aside: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'A panel beside the page, which stays in view.',
          },
          footer: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What closes the page, at the bottom of the window or lower.',
          },
          gap: {
            type: 'Responsive<Space>',
            initial: "'large'",
            text: 'Space between the bar, the page and the footer.',
          },
          width: {
            type: "'reading' | 'wide' | 'app' | 'full'",
            initial: "'full'",
            text: 'The most room the page takes. Use app with a Sidebar, and give the Header the same width.',
          },
          nested: {
            type: 'boolean',
            initial: 'false',
            text: 'For a shell inside a page or another shell. The content is not a main, and the shell is as tall as what it holds.',
          },
        }}
      />
    </>
  )
}
