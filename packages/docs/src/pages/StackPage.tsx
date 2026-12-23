import { type StackProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Stack.
 */
export function StackPage() {
  return (
    <>
      <Example name="StackRow" title="In a row">
        A row wraps when it runs out of room, so it needs no breakpoint.
      </Example>
      <Example name="StackResponsive" title="By the room there is">
        The direction and the gap take one value, or one for each width: medium from 32rem and wide
        from 56rem. The width is that of the AppShell, Container or GridItem around it, and without
        one that of the window.
      </Example>
      <Example name="BoxGrow" title="One child that grows">
        Put it in a Box with grow. With wrap set to false, the row stays in one line and the child
        that grows gives way.
      </Example>
      <Example name="StackList" title="As a list">
        Render a <code>ul</code> or an <code>ol</code> when the children are items of a list. The
        markers and the indent go away.
      </Example>
      <PropList<StackProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'section' | 'ul' | 'ol'",
            initial: "'div'",
            text: 'Element to render.',
          },
          direction: {
            type: "Responsive<'column' | 'row'>",
            initial: "'column'",
            text: 'Direction the children flow in.',
          },
          gap: {
            type: 'Responsive<Space>',
            initial: "'medium'",
            text: 'Space between the children, from tiny to section in the space tokens.',
          },
          align: {
            type: "'start' | 'center' | 'end' | 'baseline' | 'stretch'",
            initial: 'stretch in a column, center in a row',
            text: 'Position across the direction.',
          },
          justify: {
            type: "'start' | 'center' | 'end' | 'between'",
            initial: "'start'",
            text: 'Position along the direction.',
          },
          wrap: {
            type: 'boolean',
            initial: 'true',
            text: 'Lets a row continue on the next line when it runs out of room.',
          },
        }}
      />
    </>
  )
}
