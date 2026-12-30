import { Avatar, Item, Table } from '@studiolambda/design'

const people = [
  { name: 'Ana Puig', role: 'Owner', since: 2021 },
  { name: 'Marc Serra', role: 'Editor', since: 2023 },
  { name: 'Laia Vidal', role: 'Reader', since: 2025 },
]

export function TablePeople() {
  return (
    <Table caption="People" hideCaption>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Role</th>
          <th scope="col" data-numeric>
            Since
          </th>
        </tr>
      </thead>
      <tbody>
        {people.map(({ name, role, since }) => (
          <tr key={name}>
            <th scope="row">
              <Item
                size="small"
                flush
                media={<Avatar size="small" name={name} aria-hidden />}
                title={name}
              />
            </th>
            <td>{role}</td>
            <td data-numeric>{since}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
