import { type AccordionItemProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Accordion and its items.
 */
export function AccordionPage() {
  return (
    <>
      <Example name="AccordionIndependent" title="Independent items">
        Without a name, each item opens and closes on its own. Give the items the same name to keep
        one open at a time. The summary can hold a heading, so that the items show up in the outline
        of the page.
      </Example>
      <PropList<AccordionItemProps, 'details'>
        element="details"
        items={{
          summary: {
            type: 'ReactNode',
            text: 'On AccordionItem. What the item is about, always visible. Pressing it opens or closes the item.',
          },
        }}
      />
    </>
  )
}
