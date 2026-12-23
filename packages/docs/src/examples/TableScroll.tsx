import { Table } from '@studiolambda/design'

const planets = [
  { name: 'Mercury', diameter: '4,879', distance: '57.9' },
  { name: 'Venus', diameter: '12,104', distance: '108.2' },
  { name: 'Earth', diameter: '12,756', distance: '149.6' },
  { name: 'Mars', diameter: '6,792', distance: '228.0' },
  { name: 'Jupiter', diameter: '142,984', distance: '778.5' },
  { name: 'Saturn', diameter: '120,536', distance: '1,432.0' },
  { name: 'Uranus', diameter: '51,118', distance: '2,867.0' },
  { name: 'Neptune', diameter: '49,528', distance: '4,515.0' },
]

export function TableScroll() {
  return (
    <Table caption="Planets" style={{ maxHeight: 280 }}>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col" data-numeric>
            Diameter, km
          </th>
          <th scope="col" data-numeric>
            From the Sun, million km
          </th>
        </tr>
      </thead>
      <tbody>
        {planets.map(({ name, diameter, distance }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td data-numeric>{diameter}</td>
            <td data-numeric>{distance}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
