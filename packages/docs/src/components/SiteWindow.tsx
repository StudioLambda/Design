import { Frame } from 'docs:components/Frame'
import { type Site } from 'docs:sites'
import styles from './SiteWindow.module.css'

/**
 * Props for the SiteWindow component.
 */
export interface SiteWindowProps {
  /**
   * The site on display.
   */
  readonly site: Site
}

/**
 * Renders an example site in a small window. It is the site itself, so it
 * is never out of date, and it cannot be used here: a press anywhere opens
 * it. The link has no name, so put another one to the same place nearby.
 *
 * @param props - The site on display.
 */
export function SiteWindow({ site }: SiteWindowProps) {
  return (
    <Frame>
      <div className={styles.root}>
        {/* It is a page of this same site, so there is nothing to keep out. */}
        {/* oxlint-disable-next-line react/iframe-missing-sandbox */}
        <iframe
          className={styles.page}
          src={site.path}
          title={site.title}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          inert
        />
        <a className={styles.link} href={site.path} tabIndex={-1} aria-hidden="true" />
      </div>
    </Frame>
  )
}
