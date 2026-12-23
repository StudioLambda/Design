import { useId } from 'react'
import { Accordion, AccordionItem, Box, Text } from '@studiolambda/design'

export function AccordionPreview() {
  const name = useId()

  return (
    <Box size="small">
      <Accordion>
        <AccordionItem name={name} summary="Shipping" open>
          <Text tone="soft">Orders leave the next working day.</Text>
        </AccordionItem>
        <AccordionItem name={name} summary="Returns">
          <Text tone="soft">Send anything back within 30 days.</Text>
        </AccordionItem>
        <AccordionItem name={name} summary="Payment">
          <Text tone="soft">Pay by card or by bank transfer.</Text>
        </AccordionItem>
      </Accordion>
    </Box>
  )
}
