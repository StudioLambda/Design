import { type ComponentType, type ReactNode } from 'react'
import { catalogue, type Entry } from 'docs:catalogue'
import { ComponentsSidebar } from 'docs:components/ComponentsSidebar'
import { ContentsSidebar } from 'docs:components/ContentsSidebar'
import { RecipesSidebar } from 'docs:components/RecipesSidebar'
import { Specimen } from 'docs:components/Specimen'
import { getExample, getSite } from 'docs:examples'
import { ComponentsPage } from 'docs:pages/ComponentsPage'
import { ExamplesPage } from 'docs:pages/ExamplesPage'
import { FoundationPage } from 'docs:pages/FoundationPage'
import { OverviewPage } from 'docs:pages/OverviewPage'
import { RecipePage } from 'docs:pages/RecipePage'
import { recipeHeadings, RecipesPage } from 'docs:pages/RecipesPage'
import { getFileHeadings, SiteCodePage } from 'docs:pages/SiteCodePage'
import { recipes, wholePage, type Recipe } from 'docs:recipes'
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
   * Name shown in the browser tab.
   */
  readonly title: string

  /**
   * Server component that renders the content of the page.
   */
  readonly Content: ComponentType

  /**
   * The navigation beside the page, for a part of the site with many pages
   * or for a long page. Defaults to none.
   */
  readonly sidebar?: ReactNode

  /**
   * Shows the content alone, without the bar, the margins and the footer
   * of the site. Defaults to `false`.
   */
  readonly isBare?: boolean
}

/**
 * Builds an example site, and the page with its code.
 */
function toSitePages(site: Site): Page[] {
  const { title, path, folder, name, codePath } = site

  return [
    { path, title, Content: getSite(folder, name).Preview, isBare: true },
    {
      path: codePath,
      title: `Code of ${title}`,
      Content: () => <SiteCodePage site={site} />,
      sidebar: <ContentsSidebar label="Files" headings={getFileHeadings(site)} />,
    },
  ]
}

/**
 * Builds the page of a recipe.
 */
function toRecipePage(recipe: Recipe): Page {
  const { title, path } = recipe

  return {
    path,
    title,
    Content: () => <RecipePage recipe={recipe} />,
    sidebar: <RecipesSidebar path={path} />,
  }
}

/**
 * Builds the page of a component.
 */
function toComponentPage(entry: Entry): Page {
  const { title, path } = entry

  return {
    path,
    title,
    Content: () => <Specimen entry={entry} />,
    sidebar: <ComponentsSidebar path={path} />,
  }
}

/**
 * Every page. The ones about components come from the catalogue, and the
 * example sites and the recipes from their own lists.
 */
export const pages: readonly Page[] = [
  { path: '/', title: 'Overview', Content: OverviewPage },
  { path: '/foundation/', title: 'Foundation', Content: FoundationPage },
  { path: '/examples/', title: 'Examples', Content: ExamplesPage },
  ...sites.flatMap(toSitePages),
  {
    path: '/recipes/',
    title: 'Recipes',
    Content: RecipesPage,
    sidebar: <ContentsSidebar label="Recipes" headings={recipeHeadings} />,
  },
  ...recipes.map(toRecipePage),
  {
    path: wholePage.path,
    title: wholePage.title,
    Content: getExample(wholePage.name, 'recipes').Preview,
    isBare: true,
  },
  {
    path: '/components/',
    title: 'Components',
    Content: ComponentsPage,
    sidebar: <ComponentsSidebar path="/components/" />,
  },
  ...catalogue.flatMap((group) => group.entries).map(toComponentPage),
]
