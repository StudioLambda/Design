import { Accordion, AccordionItem, Box, Heading, Text } from '@studiolambda/design'

export function AccordionIndependent() {
  return (
    <Box size="small">
      <Accordion>
        <AccordionItem summary={<Heading level={3}>Ingredients</Heading>} open>
          <Text tone="soft">Tomatoes, bread, olive oil and salt.</Text>
        </AccordionItem>
        <AccordionItem summary={<Heading level={3}>Method</Heading>}>
          <Text tone="soft">Rub the tomato on the bread, then add the oil and the salt.</Text>
        </AccordionItem>
      </Accordion>
    </Box>
  )
}
