import { ChevronUp } from 'lucide-react'
import { catalogue, type Entry } from 'docs:catalogue'
import { type Page } from 'docs:pages'
import { recipes, type Recipe } from 'docs:recipes'
import { sites, type Site } from 'docs:sites'
import styles from './Dock.module.css'

/**
 * What the list holds: the example sites, the recipes, and then the
 * components by purpose.
 */
const groups: readonly { title: string; entries: readonly (Entry | Recipe | Site)[] }[] = [
  { title: 'Example sites', entries: sites },
  { title: 'Recipes', entries: recipes },
  ...catalogue,
]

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
 * Renders the floating bar and the list it opens, of every other page. The
 * list is a native popover, so it works before JavaScript loads.
 *
 * @param props - The page being shown.
 */
export function Dock({ page }: DockProps) {
  const current = groups.flatMap((group) => group.entries).find(({ path }) => path === page.path)

  return (
    <nav className={styles.root} aria-label="Site">
      <div className={styles.bar}>
        <span className={styles.hover} aria-hidden="true" />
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
          aria-label={current && `${current.title}, show all components`}
          data-current={current !== undefined}>
          <span>{current?.title ?? 'Components'}</span>
          <ChevronUp size={18} />
        </button>
      </div>
      <div id="components" popover="auto" className={styles.menu}>
        {groups.map((group) => (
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
