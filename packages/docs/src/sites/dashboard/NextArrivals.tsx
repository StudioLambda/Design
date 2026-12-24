import { Badge, Table } from '@studiolambda/design'
import { type Arrival } from './data'
import { DetailsButton } from './DetailsButton'

interface NextArrivalsProps {
  readonly arrivals: readonly Arrival[]
  readonly onOpen: (id: string) => void
}

export function NextArrivals({ arrivals, onOpen }: NextArrivalsProps) {
  const next = arrivals.toSorted((one, other) => one.due.localeCompare(other.due)).slice(0, 5)

  return (
    <Table caption="Next arrivals">
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Hut</th>
          <th scope="col" data-numeric>
            Due
          </th>
          <th scope="col" aria-label="Details" />
        </tr>
      </thead>
      <tbody>
        {next.map((arrival) => (
          <tr key={arrival.id}>
            <th scope="row">
              {arrival.name}{' '}
              {arrival.isLate && (
                <Badge size="small" variant="warning">
                  Late
                </Badge>
              )}
            </th>
            <td>{arrival.hut}</td>
            <td data-numeric>{arrival.due}</td>
            <td data-numeric>
              <DetailsButton arrival={arrival} onOpen={onOpen} />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
