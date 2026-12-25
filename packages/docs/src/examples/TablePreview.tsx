import { Box, Table } from '@studiolambda/design'

export function TablePreview() {
  return (
    <Box size="medium">
      <Table caption="Inner planets">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col" data-numeric>
              Diameter, km
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Mercury</th>
            <td data-numeric>4,879</td>
          </tr>
          <tr>
            <th scope="row">Venus</th>
            <td data-numeric>12,104</td>
          </tr>
          <tr>
            <th scope="row">Earth</th>
            <td data-numeric>12,756</td>
          </tr>
        </tbody>
      </Table>
    </Box>
  )
}
