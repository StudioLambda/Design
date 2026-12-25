import { Section } from '@studiolambda/design'
import { Plate } from 'docs:components/Plate'
import { type Recipe } from 'docs:recipes'

/**
 * Props for the RecipePage component.
 */
interface RecipePageProps {
  /**
   * The recipe on display.
   */
  readonly recipe: Recipe
}

/**
 * Renders a recipe with its code.
 *
 * @param props - The recipe on display.
 */
export function RecipePage({ recipe }: RecipePageProps) {
  return (
    <Section level={1} title={recipe.title} description={recipe.summary}>
      <Plate recipe={recipe} hasCode />
    </Section>
  )
}
