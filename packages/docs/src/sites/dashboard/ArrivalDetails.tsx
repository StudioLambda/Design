import {
  Button,
  DescriptionItem,
  DescriptionList,
  Dialog,
  Link,
  Stack,
  Text,
} from '@studiolambda/design'
import { type Arrival } from './data'

interface ArrivalDetailsProps {
  readonly id: string
  readonly arrival: Arrival | undefined
  readonly checkIn: (ids: readonly string[]) => Promise<void>
}

export function ArrivalDetails({ id, arrival, checkIn }: ArrivalDetailsProps) {
  return (
    <Dialog
      id={id}
      side="end"
      title={arrival?.name ?? 'Arrival'}
      actions={
        arrival !== undefined &&
        !arrival.isHere && (
          <Button
            variant="solid"
            action={() => checkIn([arrival.id])}
            command="close"
            commandFor={id}>
            Check in
          </Button>
        )
      }>
      {arrival !== undefined && (
        <Stack gap="large">
          <DescriptionList>
            <DescriptionItem term="Booking">{arrival.id}</DescriptionItem>
            <DescriptionItem term="Hut">{arrival.hut}</DescriptionItem>
            <DescriptionItem term="People">{arrival.people}</DescriptionItem>
            <DescriptionItem term="Due">{arrival.due}</DescriptionItem>
            <DescriptionItem term="Email">
              <Link href={`mailto:${arrival.email}`}>{arrival.email}</Link>
            </DescriptionItem>
          </DescriptionList>
          {arrival.note !== undefined && <Text>{arrival.note}</Text>}
        </Stack>
      )}
    </Dialog>
  )
}
