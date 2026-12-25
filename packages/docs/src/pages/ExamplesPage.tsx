import { Button, Section, Stack } from '@studiolambda/design'
import { SiteWindow } from 'docs:components/SiteWindow'
import { sites } from 'docs:sites'

/**
 * Renders the example sites, each one in a window as wide as the page. A
 * press on it opens the site itself, with nothing around it.
 */
export function ExamplesPage() {
  return (
    <Section
      level={1}
      title="Examples"
      description="Whole pages of one invented company, made of these components and no CSS. Open one and use it."
      gap="section">
      {sites.map((site) => (
        <Section
          key={site.path}
          title={site.title}
          description={site.summary}
          actions={
            <Stack direction="row" gap="small">
              <Button href={site.codePath} aria-label={`Code of ${site.title}`}>
                Code
              </Button>
              <Button variant="solid" href={site.path} aria-label={`Open ${site.title}`}>
                Open
              </Button>
            </Stack>
          }>
          <SiteWindow site={site} />
        </Section>
      ))}
    </Section>
  )
}
