import { Section } from '@studiolambda/design'
import { catalogue, toGroupId } from 'docs:catalogue'
import { Gallery } from 'docs:components/Gallery'

/**
 * Renders every component, running, as a way into its page, in one section
 * for each purpose. The first section is in the HTML, so it shows at once.
 * The others load when they are scrolled into view.
 */
export function ComponentsPage() {
  return (
    <Section
      level={1}
      title="Components"
      description="Every one here is running. Open it for its examples, its code and its props."
      gap="section">
      {catalogue.map((group, index) => (
        <Section
          key={group.title}
          id={toGroupId(group)}
          title={group.title}
          description={group.summary}>
          <Gallery entries={group.entries} isLazy={index > 0} />
        </Section>
      ))}
    </Section>
  )
}
