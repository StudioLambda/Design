import { Heading, Stack, Text, type RevealProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the notes and props of Reveal.
 */
export function RevealPage() {
  return (
    <>
      <section>
        <Stack gap="small">
          <Heading level={2}>Loading again</Heading>
          <Text tone="soft">
            In a transition, content that has to wait again stays on screen until the new content is
            ready. The example gives Reveal a new <code>key</code>, which brings the fallback back.
          </Text>
        </Stack>
      </section>
      <section>
        <Stack gap="small">
          <Heading level={2}>Loading on scroll</Heading>
          <Text tone="soft">
            With <code>lazy</code>, the content is not rendered until its fallback is in view, so
            nothing it needs is requested before. The gallery of this site loads this way.
          </Text>
        </Stack>
      </section>
      <PropList<RevealProps>
        items={{
          fallback: {
            type: 'ReactNode',
            text: 'What to show while the content waits. Give it the size of the content, so nothing moves.',
          },
          lazy: {
            type: 'boolean',
            initial: 'false',
            text: 'Waits until the fallback is scrolled into view. The HTML then has only the fallback.',
          },
          children: {
            type: 'ReactNode',
            text: 'The content. Like the fallback, it needs an element, because bare text does not animate.',
          },
        }}
      />
    </>
  )
}
