import { catalogue } from 'docs:catalogue'
import { Icon } from 'docs:components/Icon'
import { type Page } from 'docs:pages'
import styles from './Dock.module.css'

/**
 * Props for the Dock component.
 */
export interface DockProps {
  /**
   * The page being shown.
   */
  readonly page: Page
}

/**
 * Renders the floating bar and the list of components it opens. The
 * list is a native popover, so it works before JavaScript loads.
 *
 * @param props - The page being shown.
 */
export function Dock({ page }: DockProps) {
  return (
    <nav className={styles.root} aria-label="Site">
      <div className={styles.bar}>
        <a className={styles.tab} href="/" aria-current={toCurrent(page.path === '/')}>
          <span>Overview</span>
        </a>
        <a
          className={styles.tab}
          href="/foundation/"
          aria-current={toCurrent(page.path === '/foundation/')}>
          <span>Foundation</span>
        </a>
        <button
          type="button"
          className={styles.tab}
          popoverTarget="components"
          aria-label={page.entry && `${page.entry.title}, show all components`}
          data-current={page.entry !== undefined}>
          <span>{page.entry?.title ?? 'Components'}</span>
          <Icon name="up" />
        </button>
      </div>
      <div id="components" popover="auto" className={styles.menu}>
        {catalogue.map((group) => (
          <section key={group.title} className={styles.group} aria-label={group.title}>
            <h2 className={styles.title}>{group.title}</h2>
            <ul className={styles.list}>
              {group.entries.map(({ path, title }) => (
                <li key={path}>
                  <a
                    className={styles.link}
                    href={path}
                    aria-current={toCurrent(path === page.path)}>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </nav>
  )
}

/**
 * Builds the value for `aria-current`, which is left out when false.
 */
function toCurrent(isCurrent: boolean) {
  return isCurrent ? 'page' : undefined
}
