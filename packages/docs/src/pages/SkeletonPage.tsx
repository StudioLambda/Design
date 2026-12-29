import { type SkeletonProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Skeleton.
 */
export function SkeletonPage() {
  return (
    <>
      <Example name="SkeletonText" title="In place of text">
        Put it inside the component that will hold the text. It takes the size of a line there, so
        nothing moves when the text arrives. Set a width near that of the text. Give
        <code>aria-hidden</code> to what is around it, since a heading without words says nothing.
      </Example>
      <Example name="SkeletonBlock" title="In place of anything else">
        A block takes its size and its corners from <code>className</code> or <code>style</code>.
        Screen readers skip it, so say in words what is loading when they need to know.
      </Example>
      <PropList<SkeletonProps, 'span'>
        element="span"
        items={{
          shape: {
            type: "'line' | 'block'",
            initial: "'line'",
            text: 'A line of the text around it, or a block with the size you give it.',
          },
        }}
      />
    </>
  )
}
