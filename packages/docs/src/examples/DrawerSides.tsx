import { useId } from 'react'
import { Button, Drawer, Stack } from '@studiolambda/design'

const sides = [
  { side: 'start', label: 'From the start' },
  { side: 'end', label: 'From the end' },
  { side: 'bottom', label: 'From the bottom' },
] as const

export function DrawerSides() {
  const id = useId()

  return (
    <Stack direction="row" gap="small">
      {sides.map(({ side, label }) => (
        <div key={side}>
          <Button command="show-modal" commandFor={`${id}-${side}`}>
            {label}
          </Button>
          <Drawer id={`${id}-${side}`} title={label} side={side}>
            Drag it back to its edge, press outside, or press Escape.
          </Drawer>
        </div>
      ))}
    </Stack>
  )
}
