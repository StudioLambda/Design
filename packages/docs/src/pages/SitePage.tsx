import { Box, Link, Section, Tab, Tabs, TabsList, TabsPanel } from '@studiolambda/design'
import { Code } from 'docs:components/Code'
import { getSite } from 'docs:examples'
import { type Site } from 'docs:sites'
import styles from './RecipePage.module.css'

/**
 * Props for the SitePage component.
 */
interface SitePageProps {
  /**
   * The site on display.
   */
  readonly site: Site
}

/**
 * Renders an example site in a frame, so that it has a window of its own to
 * scroll in, with a link that opens it alone and the code of its files.
 *
 * @param props - The site on display.
 */
export function SitePage({ site }: SitePageProps) {
  const { title, summary, folder, name, pagePath } = site
  const { files } = getSite(folder, name)

  return (
    <Section
      level={1}
      title={title}
      description={summary}
      actions={
        <Link variant="standalone" href={pagePath}>
          Open the page
        </Link>
      }>
      {/* It is a page of this same site, so there is nothing to keep out. */}
      {/* oxlint-disable-next-line react/iframe-missing-sandbox */}
      <iframe className={styles.page} src={pagePath} title={title} />
      <Tabs defaultValue={`${name}.tsx`}>
        <TabsList aria-label="Files">
          {files.map(({ file }) => (
            <Tab key={file} value={file}>
              {file}
            </Tab>
          ))}
        </TabsList>
        {files.map(({ file, code }) => (
          <TabsPanel key={file} value={file}>
            <Box surface="panel" padding="none">
              <Code file={file} code={code} />
            </Box>
          </TabsPanel>
        ))}
      </Tabs>
    </Section>
  )
}
