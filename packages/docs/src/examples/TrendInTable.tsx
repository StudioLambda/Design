import { Table, Trend } from '@studiolambda/design'

export function TrendInTable() {
  return (
    <Table caption="Visitors this week">
      <tbody>
        <tr>
          <th scope="row">Blog</th>
          <td data-numeric>8,204</td>
          <td data-numeric>
            <Trend direction="up">18%</Trend>
          </td>
        </tr>
        <tr>
          <th scope="row">Shop</th>
          <td data-numeric>4,276</td>
          <td data-numeric>
            <Trend direction="down">2%</Trend>
          </td>
        </tr>
      </tbody>
    </Table>
  )
}
