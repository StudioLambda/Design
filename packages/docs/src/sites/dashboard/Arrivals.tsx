'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import {
  Badge,
  Button,
  Grid,
  Input,
  Item,
  Section,
  Select,
  Table,
  TableAction,
  TableBar,
  TableRows,
  TableSelect,
  TableSort,
} from '@studiolambda/design'
import { type Arrival, huts } from './data'
import { DetailsButton } from './DetailsButton'

interface ArrivalsProps {
  readonly arrivals: readonly Arrival[]
  readonly checkIn: (ids: readonly string[]) => Promise<void>
  readonly onOpen: (id: string) => void
}

export function Arrivals({ arrivals, checkIn, onOpen }: ArrivalsProps) {
  const [query, setQuery] = useState('')
  const [hut, setHut] = useState('')

  const rows = arrivals
    .filter((arrival) => arrival.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((arrival) => hut === '' || arrival.hut === hut)
    .map((arrival) => ({
      id: arrival.id,
      cells: (
        <>
          <TableSelect label={arrival.name} />
          <th scope="row">{arrival.name}</th>
          <td>{arrival.hut}</td>
          <td data-numeric>{arrival.people}</td>
          <td data-numeric>{arrival.due}</td>
          <td>
            {arrival.isHere && <Badge size="small">Here</Badge>}
            {arrival.isLate && !arrival.isHere && (
              <Badge size="small" variant="warning">
                Late
              </Badge>
            )}
          </td>
          <td data-numeric>
            <DetailsButton arrival={arrival} onOpen={onOpen} />
          </td>
        </>
      ),
      sortValues: {
        name: arrival.name,
        hut: arrival.hut,
        people: arrival.people,
        due: arrival.due,
      },
    }))

  return (
    <Section
      level={1}
      titleSize="heading"
      title="Arrivals"
      description="Who sleeps in a new hut tonight."
      gap="huge"
      actions={
        <Button variant="solid" command="show-modal" commandFor="new-booking">
          New booking
        </Button>
      }>
      <Grid columns={{ base: 1, medium: 2, wide: 3 }} gap="medium">
        <Input
          type="search"
          icon={<Search size={18} />}
          aria-label="Search by name"
          placeholder="Search by name"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select aria-label="Hut" value={hut} onChange={(event) => setHut(event.target.value)}>
          <option value="">All huts</option>
          {huts.map(({ name }) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
      </Grid>
      <Table
        caption="Tonight"
        rows={rows}
        sort={{ by: 'due', direction: 'ascending' }}
        bar={
          <TableBar>
            <TableAction action={checkIn}>Check in</TableAction>
          </TableBar>
        }>
        <thead>
          <tr>
            <TableSelect label="Select all" />
            <TableSort by="name">Name</TableSort>
            <TableSort by="hut">Hut</TableSort>
            <TableSort by="people" data-numeric>
              People
            </TableSort>
            <TableSort by="due" data-numeric>
              Due
            </TableSort>
            <th scope="col">State</th>
            <th scope="col" aria-label="Details" />
          </tr>
        </thead>
        <TableRows
          empty={
            <Item
              direction="column"
              title="Nobody by that name"
              description="Try fewer letters, or all the huts."
            />
          }
        />
      </Table>
    </Section>
  )
}
