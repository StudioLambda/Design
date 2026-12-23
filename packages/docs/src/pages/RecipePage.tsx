import { Box, Link, Section } from '@studiolambda/design'
import { Code } from 'docs:components/Code'
import { getExample } from 'docs:examples'
import { type Recipe } from 'docs:recipes'
import styles from './RecipePage.module.css'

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
 * Renders a recipe with its code, on the color of a page, since that is what
 * it is a part of. One that is a whole page is in a frame, so
 * that it has a window of its own to scroll in, and a link opens it alone.
 *
 * @param props - The recipe on display.
 */
export function RecipePage({ recipe }: RecipePageProps) {
  const { title, summary, name, pagePath } = recipe
  const { Preview, code, file } = getExample(name, 'recipes')

  return (
    <Section
      level={1}
      title={title}
      description={summary}
      actions={
        pagePath !== undefined && (
          <Link variant="standalone" href={pagePath}>
            Open the page
          </Link>
        )
      }>
      {pagePath === undefined ? (
        <div className={styles.piece}>
          <Preview />
        </div>
      ) : (
        // It is a page of this same site, so there is nothing to keep out.
        // oxlint-disable-next-line react/iframe-missing-sandbox
        <iframe className={styles.page} src={pagePath} title={title} />
      )}
      <Box surface="panel" padding="none">
        <Code file={file} code={code} />
      </Box>
    </Section>
  )
}
