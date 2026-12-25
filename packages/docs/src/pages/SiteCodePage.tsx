import { Button, Section, Stack } from '@studiolambda/design'
import { Code } from 'docs:components/Code'
import { Frame } from 'docs:components/Frame'
import { getSite } from 'docs:examples'
import { type Site } from 'docs:sites'

/**
 * Props for the SiteCodePage component.
 */
interface SiteCodePageProps {
  /**
   * The site whose code to show.
   */
  readonly site: Site
}

/**
 * Lists the files of an example site, for the contents at the side.
 *
 * @param site - The site.
 * @returns A heading for each file, whose name is its `id`.
 *
 * @example
 * getFileHeadings(site) // [{ id: 'Landing.tsx', text: 'Landing.tsx', depth: 2 }]
 */
export function getFileHeadings({ folder, name }: Site) {
  return getSite(folder, name).files.map(({ file }) => ({ id: file, text: file, depth: 2 }))
}

/**
 * Renders the code of an example site, one file after the other, so that a
 * search in the page goes through all of it.
 *
 * @param props - The site whose code to show.
 */
export function SiteCodePage({ site }: SiteCodePageProps) {
  const { files } = getSite(site.folder, site.name)

  return (
    <Section
      level={1}
      title={site.title}
      description="All of its code. The first file is the page, and the others are its parts."
      actions={
        <Button variant="solid" href={site.path}>
          Open
        </Button>
      }>
      <Stack gap="large">
        {files.map(({ file, code }) => (
          <div key={file} id={file}>
            <Frame>
              <Code file={file} code={code} />
            </Frame>
          </div>
        ))}
      </Stack>
    </Section>
  )
}
