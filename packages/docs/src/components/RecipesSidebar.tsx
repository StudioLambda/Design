import { NavigationLink, Sidebar, SidebarGroup } from '@studiolambda/design'
import { recipes } from 'docs:recipes'

/**
 * Props for the RecipesSidebar component.
 */
export interface RecipesSidebarProps {
  /**
   * Path of the page being shown.
   */
  readonly path: string
}

/**
 * Renders the way from one recipe to the others.
 *
 * @param props - The path of the page.
 */
export function RecipesSidebar({ path }: RecipesSidebarProps) {
  return (
    <Sidebar label="Recipes">
      <SidebarGroup>
        <NavigationLink href="/recipes/">All recipes</NavigationLink>
      </SidebarGroup>
      <SidebarGroup label="Down the page">
        {recipes.map((recipe) => (
          <NavigationLink
            key={recipe.path}
            href={recipe.path}
            aria-current={recipe.path === path ? 'page' : undefined}>
            {recipe.title}
          </NavigationLink>
        ))}
      </SidebarGroup>
    </Sidebar>
  )
}
