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
          <Text>
            In a transition, content that has to wait again stays on screen until the new content is
            ready. The example gives Reveal a new <code>key</code>, which brings the fallback back.
          </Text>
        </Stack>
      </section>
      <PropList<RevealProps>
        items={{
          fallback: {
            type: 'ReactNode',
            text: 'What to show while the content waits. Give it the size of the content, so nothing moves.',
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
