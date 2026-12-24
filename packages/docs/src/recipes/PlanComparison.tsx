import { Check } from 'lucide-react'
import { Section, Table, Text } from '@studiolambda/design'

const rows = [
  { name: 'Tickets a month', values: ['30', 'No limit', 'No limit'] },
  { name: 'People', values: ['1', '5', '25'] },
  { name: 'Photos on arrival', values: [true, true, true] },
  { name: 'Texts to customers', values: [false, true, true] },
  { name: 'Quotes by text', values: [false, true, true] },
  { name: 'Parts and stock', values: [false, true, true] },
  { name: 'Several addresses', values: [false, false, true] },
  { name: 'Reports by shop', values: [false, false, true] },
]

export function PlanComparison() {
  return (
    <Section title="Compare the plans" description="Everything, side by side." gap="huge">
      <Table caption="What each plan includes">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Bench</th>
            <th scope="col">Shop</th>
            <th scope="col">Branches</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, values: [bench, shop, branches] }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {[bench, shop, branches].map((value, index) => (
                <td key={index}>
                  {value === true && <Check size={18} role="img" aria-label="Included" />}
                  {value === false && (
                    <Text as="span" size="small" tone="soft">
                      No
                    </Text>
                  )}
                  {typeof value === 'string' && value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Section>
  )
}
