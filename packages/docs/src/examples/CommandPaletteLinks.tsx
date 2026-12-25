import { useId } from 'react'
import { Button, CommandPalette } from '@studiolambda/design'

const groups = [
  {
    title: 'Components',
    commands: [
      { label: 'Combobox', keywords: 'autocomplete', href: '/components/combobox/' },
      { label: 'DatePicker', keywords: 'calendar', href: '/components/date-picker/' },
    ],
  },
]

export function CommandPaletteLinks() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Find a component
      </Button>
      <CommandPalette id={id} title="Components" searchLabel="Search components" groups={groups} />
    </>
  )
}
