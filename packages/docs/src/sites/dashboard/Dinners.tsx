import { Section, Table } from '@studiolambda/design'
import { huts, taken } from './data'

export function Dinners() {
  return (
    <Section
      level={1}
      titleSize="heading"
      title="Dinners"
      description={`${taken} plates tonight, at 19:30.`}
      gap="huge">
      <Table caption="Tonight">
        <thead>
          <tr>
            <th scope="col">Hut</th>
            <th scope="col">Dinner</th>
            <th scope="col">Diets</th>
            <th scope="col" data-numeric>
              Plates
            </th>
          </tr>
        </thead>
        <tbody>
          {huts.map(({ id, name, dinner, diets, taken }) => (
            <tr key={id}>
              <th scope="row">{name}</th>
              <td>{dinner}</td>
              <td>{diets}</td>
              <td data-numeric>{taken}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Section>
  )
}
