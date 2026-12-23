/**
 * A recipe on display: a part of a page, made of components alone.
 */
export interface Recipe {
  /**
   * Name of the recipe.
   */
  readonly title: string

  /**
   * Where its page lives. Starts and ends with a slash.
   */
  readonly path: string

  /**
   * What the recipe is for, in one sentence.
   */
  readonly summary: string

  /**
   * Name of the file in `recipes/`, and of its export.
   */
  readonly name: string

  /**
   * Where the recipe is shown on its own, without this site around it. Only
   * for one that is a whole page.
   */
  readonly pagePath?: string
}

/**
 * Every recipe, in the order of a landing page. One that is not listed here
 * has no page.
 */
export const recipes: readonly Recipe[] = [
  {
    title: 'Landing page',
    path: '/recipes/landing-page/',
    summary: 'All of the recipes, as one page.',
    name: 'LandingPage',
    pagePath: '/recipes/landing-page/full/',
  },
  {
    title: 'Navigation menu',
    path: '/recipes/navigation-menu/',
    summary: 'The bar of a site, with a panel of links.',
    name: 'NavigationMenu',
  },
  {
    title: 'Hero',
    path: '/recipes/hero/',
    summary: 'What it is, and what to do next.',
    name: 'Hero',
  },
  {
    title: 'Logos',
    path: '/recipes/logos/',
    summary: 'Who uses it, in a row that moves slowly.',
    name: 'Logos',
  },
  {
    title: 'Feature grid',
    path: '/recipes/feature-grid/',
    summary: 'What it does, in short pieces.',
    name: 'FeatureGrid',
  },
  {
    title: 'Bento',
    path: '/recipes/bento/',
    summary: 'A few features, shown at work.',
    name: 'Bento',
  },
  {
    title: 'Testimonials',
    path: '/recipes/testimonials/',
    summary: 'What people say about it.',
    name: 'Testimonials',
  },
  {
    title: 'Pricing',
    path: '/recipes/pricing/',
    summary: 'The plans, by month or by year.',
    name: 'Pricing',
  },
  {
    title: 'Plan comparison',
    path: '/recipes/plan-comparison/',
    summary: 'What each plan has, side by side.',
    name: 'PlanComparison',
  },
  {
    title: 'FAQ',
    path: '/recipes/faq/',
    summary: 'The questions that come before a decision.',
    name: 'Faq',
  },
  {
    title: 'Call to action',
    path: '/recipes/call-to-action/',
    summary: 'The next step, once more, at the end.',
    name: 'CallToAction',
  },
  {
    title: 'Newsletter',
    path: '/recipes/newsletter/',
    summary: 'A form for one address.',
    name: 'Newsletter',
  },
  {
    title: 'Footer',
    path: '/recipes/footer/',
    summary: 'Every other link of the site.',
    name: 'Footer',
  },
]
