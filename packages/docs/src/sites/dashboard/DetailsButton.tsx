import { ChevronRight } from 'lucide-react'
import { Button } from '@studiolambda/design'
import { type Arrival } from './data'

interface DetailsButtonProps {
  readonly arrival: Arrival
  readonly onOpen: (id: string) => void
}

export function DetailsButton({ arrival: { id, name }, onOpen }: DetailsButtonProps) {
  return (
    <Button
      variant="bare"
      label={`Details of ${name}`}
      icon={<ChevronRight size={18} />}
      command="show-modal"
      commandFor="arrival"
      onClick={() => onOpen(id)}
    />
  )
}
