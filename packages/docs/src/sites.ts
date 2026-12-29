/**
 * An example site: a whole page, made of components alone.
 */
export interface Site {
  /**
   * Name of the site.
   */
  readonly title: string

  /**
   * Where the site is, with none of this one around it.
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
   * Where the page with its code lives.
   */
  readonly codePath: string
}

/**
 * Every example site, in display order. One that is not listed here has no
 * page.
 */
export const sites: readonly Site[] = [
  {
    title: 'Walking company',
    path: '/examples/landing/',
    summary: 'A landing page, with a planner that draws the way.',
    folder: 'landing',
    name: 'Landing',
    codePath: '/examples/landing/code/',
  },
  {
    title: 'Booking desk',
    path: '/examples/dashboard/',
    summary:
      'The app of the walking company, with everything in one sidebar: the day at a glance, its arrivals and a page for each hut.',
    folder: 'dashboard',
    name: 'Dashboard',
    codePath: '/examples/dashboard/code/',
  },
]
