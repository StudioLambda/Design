import { Button, Grid, Heading, Item, Section, Stack } from '@studiolambda/design'
import { catalogue, toGroupId } from 'docs:catalogue'
import { Code } from 'docs:components/Code'
import { Frame } from 'docs:components/Frame'
import { Gallery } from 'docs:components/Gallery'
import { SiteWindow } from 'docs:components/SiteWindow'
import { recipes } from 'docs:recipes'
import { sites } from 'docs:sites'
import styles from './OverviewPage.module.css'

const entries = catalogue.flatMap((group) => group.entries)

/**
 * A few components that show the look at once: one of each kind.
 */
const featured = ['Chart', 'CommandPalette', 'Table', 'Dialog', 'Button', 'Menu'].flatMap((title) =>
  entries.filter((entry) => entry.title === title)
)

/**
 * The site in the window at the top.
 */
const opening = sites.filter(({ folder }) => folder === 'dashboard')

/**
 * What it takes to start, as it is written in an app.
 */
const start = `// npm install @studiolambda/design
import '@studiolambda/design/styles.css'
import { Button } from '@studiolambda/design'

export function Publish() {
  return <Button variant="solid">Publish</Button>
}`

/**
 * Renders the way in: what it looks like as a whole page, a few of the
 * components at work, and then the name of every one of them.
 */
export function OverviewPage() {
  return (
    <Stack gap="section">
      <Section
        level={1}
        titleSize="display"
        title="A quiet design system for React"
        description="Components, recipes and whole example pages, ready to copy into your app."
        gap="huge"
        actions={
          <Stack direction="row" gap="small">
            <Button size="large" variant="solid" href="/components/">
              See the components
            </Button>
            <Button size="large" href="/examples/">
              Examples
            </Button>
          </Stack>
        }>
        {opening.map((site) => (
          <SiteWindow key={site.path} site={site} />
        ))}
      </Section>

      <Section
        title="At work"
        description="A few of them, running."
        actions={<Button href="/components/">All {entries.length}</Button>}>
        <Gallery entries={featured} isLazy />
      </Section>

      <Section title="By purpose" description="Every component, by what it is for.">
        <ul className={styles.index}>
          {catalogue.map((group) => (
            <li key={group.title} className={styles.group}>
              <Heading level={3} size="body">
                <a className={styles.purpose} href={`/components/#${toGroupId(group)}`}>
                  {group.title}
                </a>
              </Heading>
              <ul className={styles.names} aria-label={group.title}>
                {group.entries.map(({ path, title }) => (
                  <li key={path}>
                    <a className={styles.name} href={path}>
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Recipes"
        description="Parts of a page to copy, made of these components and no CSS."
        actions={<Button href="/recipes/">All recipes</Button>}>
        <Grid as="ul" columns="large" gap="huge">
          {recipes.map(({ path, title, summary }) => (
            <Item
              key={path}
              as="li"
              className={styles.recipe}
              title={title}
              description={summary}
              href={path}
              flush
            />
          ))}
        </Grid>
      </Section>

      <Grid as="section" columns={{ base: 1, wide: '2:3' }} gap={{ base: 'large', wide: 'huge' }}>
        <Section
          title="Start"
          description="Install the package, import its styles once, and use a component anywhere, in a server component too."
        />
        <Frame>
          <Code file="Publish.tsx" code={start} />
        </Frame>
      </Grid>
    </Stack>
  )
}
