import { useId } from 'react'
import { Link, Popover, Text } from '@studiolambda/design'

export function PopoverLink() {
  const id = useId()

  return (
    <div>
      <Text>
        Written by{' '}
        <Link href="#on-hover" interestFor={id}>
          Ada
        </Link>{' '}
        last spring.
      </Text>
      <Popover id={id}>Writes about looms, numbers and engines.</Popover>
    </div>
  )
}
