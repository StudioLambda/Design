import { type ComponentType } from 'react'
import { catalogue, type Entry } from 'docs:catalogue'
import { getExample, getSite } from 'docs:examples'
import { FoundationPage } from 'docs:pages/FoundationPage'
import { OverviewPage } from 'docs:pages/OverviewPage'
import { RecipePage } from 'docs:pages/RecipePage'
import { SitePage } from 'docs:pages/SitePage'
import { recipes, type Recipe } from 'docs:recipes'
import { sites, type Site } from 'docs:sites'

/**
 * A page of the site.
 */
export interface Page {
  /**
   * Where the page lives. Starts and ends with a slash.
   */
  readonly path: string

  /**
   * Name shown in the dock and in the browser tab.
   */
  readonly title: string

  /**
   * Server component that renders the content of the page.
   */
  readonly Content: ComponentType

  /**
   * The component that the page is about, if it is about one.
   */
  readonly entry?: Entry

  /**
   * Shows the content alone, without the margins, the footer and the dock
   * of the site. Defaults to `false`.
   */
  readonly isBare?: boolean
}

/**
 * Builds the page of a recipe, and the one that shows it on its own.
 */
function toRecipePages(recipe: Recipe): Page[] {
  const { title, path, name, pagePath } = recipe
  const page = { path, title, Content: () => <RecipePage recipe={recipe} /> }

  if (pagePath === undefined) {
    return [page]
  }

  return [
    page,
    { path: pagePath, title, Content: getExample(name, 'recipes').Preview, isBare: true },
  ]
}

/**
 * Builds the page about an example site, and the site itself.
 */
function toSitePages(site: Site): Page[] {
  const { title, path, folder, name, pagePath } = site

  return [
    { path, title, Content: () => <SitePage site={site} /> },
    { path: pagePath, title, Content: getSite(folder, name).Preview, isBare: true },
  ]
}

/**
 * Every page. The ones about components come from the catalogue, and the
 * example sites and the recipes from their own lists.
 */
export const pages: readonly Page[] = [
  { path: '/', title: 'Overview', Content: OverviewPage },
  { path: '/foundation/', title: 'Foundation', Content: FoundationPage },
  ...sites.flatMap(toSitePages),
  ...recipes.flatMap(toRecipePages),
  ...catalogue
    .flatMap((group) => group.entries)
    .map((entry) => ({ path: entry.path, title: entry.title, Content: entry.Content, entry })),
]
