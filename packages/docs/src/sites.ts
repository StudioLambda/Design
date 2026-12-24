/**
 * An example site: a whole page, made of components alone.
 */
export interface Site {
  /**
   * Name of the site.
   */
  readonly title: string

  /**
   * Where its page lives. Starts and ends with a slash.
   */
  readonly path: string

  /**
   * What it shows, in one sentence.
   */
  readonly summary: string

  /**
   * Its folder in `sites/`.
   */
  readonly folder: string

  /**
   * Name of the file that holds the whole page, and of its export.
   */
  readonly name: string

  /**
   * Where the site is shown on its own, without this one around it.
   */
  readonly pagePath: string
}

/**
 * Every example site, in display order. One that is not listed here has no
 * page.
 */
export const sites: readonly Site[] = [
  {
    title: 'Walking company',
    path: '/sites/landing/',
    summary: 'A landing page, with a planner that draws the way.',
    folder: 'landing',
    name: 'Landing',
    pagePath: '/sites/landing/full/',
  },
  {
    title: 'Booking desk',
    path: '/sites/dashboard/',
    summary:
      'The dashboard of the walking company, with the day at a glance, its arrivals and an area for the huts.',
    folder: 'dashboard',
    name: 'Dashboard',
    pagePath: '/sites/dashboard/full/',
  },
]
