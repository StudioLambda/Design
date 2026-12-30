import { Search } from 'lucide-react'
import { Button, Header, NavigationLink } from '@studiolambda/design'
import { ShortcutKey } from 'docs:components/ShortcutKey'
import { searchId } from 'docs:components/SiteSearch'
import styles from './SiteHeader.module.css'

/**
 * The parts of the site, for its bar and its footer.
 */
export const parts = [
  { title: 'Components', path: '/components/' },
  { title: 'Foundation', path: '/foundation/' },
  { title: 'Recipes', path: '/recipes/' },
  { title: 'Examples', path: '/examples/' },
]

/**
 * Props for the SiteHeader component.
 */
export interface SiteHeaderProps {
  /**
   * Path of the page being shown.
   */
  readonly path: string
}

/**
 * Renders the bar of the site: its four parts, and the button that opens
 * the search. What is inside a part is in the sidebar of that part.
 *
 * @param props - The path of the page.
 */
export function SiteHeader({ path }: SiteHeaderProps) {
  /**
   * Builds the value for `aria-current`, which is left out when false.
   */
  function toCurrent(part: string) {
    if (path === part) {
      return 'page'
    }

    return path.startsWith(part) ? 'location' : undefined
  }

  return (
    <Header
      size="large"
      width="app"
      menu="Menu"
      viewTransitionName="bar"
      brand={<a href="/">λ Design</a>}
      actions={
        <Button command="show-modal" commandFor={searchId} aria-label="Search">
          <Search size={18} />
          <span className={styles.word}>Search</span>
          <ShortcutKey className={styles.key} />
        </Button>
      }>
      {parts.map((link) => (
        <NavigationLink
          key={link.path}
          href={link.path}
          className={styles.link}
          aria-current={toCurrent(link.path)}>
          {link.title}
        </NavigationLink>
      ))}
    </Header>
  )
}
