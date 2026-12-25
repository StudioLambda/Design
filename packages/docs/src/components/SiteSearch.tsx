import { CommandPalette, type CommandGroup } from '@studiolambda/design'
import { catalogue } from 'docs:catalogue'
import { recipes, wholePage } from 'docs:recipes'
import { sites } from 'docs:sites'

/**
 * The `id` of the search, for the buttons that open it.
 */
export const searchId = 'search'

/**
 * Everything there is to find. The components keep their purposes, so the
 * list can also be read through.
 */
const groups: readonly CommandGroup[] = [
  {
    title: 'Pages',
    commands: [
      { label: 'All components', keywords: 'gallery', href: '/components/' },
      {
        label: 'Foundation',
        keywords: 'tokens color type space radius motion elevation',
        href: '/foundation/',
      },
      { label: 'Recipes', keywords: 'blocks parts', href: '/recipes/' },
      { label: 'Examples', keywords: 'sites templates', href: '/examples/' },
    ],
  },
  ...catalogue.map(({ title, entries }) => ({
    title,
    commands: entries.map((entry) => ({
      label: entry.title,
      // The words of the name on their own, so that `date picker` finds DatePicker.
      keywords: `${entry.title.replaceAll(/(?=[A-Z])/g, ' ')} ${entry.keywords ?? ''}`,
      href: entry.path,
    })),
  })),
  {
    title: 'Recipes',
    commands: [...recipes, wholePage].map(({ title, path }) => ({
      label: title,
      keywords: 'recipe',
      href: path,
    })),
  },
  {
    title: 'Examples',
    commands: sites.map(({ title, path }) => ({ label: title, keywords: 'example', href: path })),
  },
]

/**
 * Renders the search of the site, which opens from the bar or with the
 * keyboard. Put it once in the page, after the content.
 */
export function SiteSearch() {
  return (
    <CommandPalette
      id={searchId}
      title="Search"
      searchLabel="Search components, recipes and examples"
      emptyLabel="Nothing has that name"
      shortcut="k"
      groups={groups}
    />
  )
}
