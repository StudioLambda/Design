import { Button, Section } from '@studiolambda/design'
import { Code } from 'docs:components/Code'
import { Frame } from 'docs:components/Frame'
import { Plate } from 'docs:components/Plate'
import { getExample } from 'docs:examples'
import { recipes, wholePage } from 'docs:recipes'

/**
 * The parts of this page, for the contents at its side.
 */
export const recipeHeadings = [
  ...recipes.map(({ title, name }) => ({ id: name, text: title, depth: 2 })),
  { id: wholePage.name, text: 'All together', depth: 2 },
]

/**
 * Renders a landing page taken apart: every recipe at its own size and
 * working, in the order in which a page has them, each with a way to its
 * code. The last part puts them together again.
 */
export function RecipesPage() {
  const { code, file } = getExample(wholePage.name, 'recipes')

  return (
    <Section
      level={1}
      title="Recipes"
      description="A landing page, taken apart. Every part is made of components alone, with no CSS, so copy one and change the words."
      gap="section"
      actions={
        <Button variant="solid" href={wholePage.path}>
          See it as one page
        </Button>
      }>
      {recipes.map((recipe) => (
        <Section
          key={recipe.path}
          id={recipe.name}
          title={recipe.title}
          description={recipe.summary}
          actions={
            <Button href={recipe.path} aria-label={`Code of ${recipe.title}`}>
              Code
            </Button>
          }>
          <Plate recipe={recipe} />
        </Section>
      ))}
      <Section
        id={wholePage.name}
        title="All together"
        description="The same parts in one file, with the space between them."
        actions={<Button href={wholePage.path}>See it as one page</Button>}>
        <Frame>
          <Code file={file} code={code} />
        </Frame>
      </Section>
    </Section>
  )
}
