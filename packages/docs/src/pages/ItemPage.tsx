import { type ItemProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Item.
 */
export function ItemPage() {
  return (
    <>
      <Example name="ItemLink" title="As a link">
        The title is the link, and all of the item can be pressed. The actions stay apart from it.
      </Example>
      <Example name="ItemSetting" title="A setting">
        The control goes in the actions, and takes its name from the title.
      </Example>
      <Example name="ItemEmpty" title="Where there is nothing yet">
        In a column it is centered. Say what will be there, and offer the way to the first one.
      </Example>
      <Example name="ItemSize" title="Sizes">
        Give what is in <code>media</code> and <code>actions</code> the same size.
      </Example>
      <PropList<ItemProps, 'div'>
        element="div"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large its text is and how much room it has.',
          },
          title: { type: 'ReactNode', text: 'What it is.' },
          media: {
            type: 'ReactNode',
            initial: 'none',
            text: 'What goes before the words, such as an Avatar. An icon gets a round fill.',
          },
          description: { type: 'ReactNode', initial: 'none', text: 'Says more, below the title.' },
          actions: {
            type: 'ReactNode',
            initial: 'none',
            text: 'What goes after the words: buttons, a Switch, a Badge or a time.',
          },
          href: {
            type: 'string',
            initial: 'none',
            text: 'Where it goes. All of the item can be pressed, apart from its actions.',
          },
          direction: {
            type: "'row' | 'column'",
            initial: "'row'",
            text: 'A row for a list, or a centered column for an empty place.',
          },
          flush: {
            type: 'boolean',
            initial: 'false',
            text: 'Lines up a row with the title above it, with no room of its own at the sides.',
          },
          as: {
            type: "'div' | 'li'",
            initial: "'div'",
            text: 'Element to render. Use li in a Stack that is a list, and in a Timeline.',
          },
        }}
      />
    </>
  )
}
