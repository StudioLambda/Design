'use client'

import { useId } from 'react'
import { Button, CommandPalette } from '@studiolambda/design'

const groups = [
  {
    title: 'Go to',
    commands: [
      { label: 'Overview', href: '/' },
      { label: 'Foundation', href: '/foundation/' },
      { label: 'Button', href: '/components/button/' },
    ],
  },
  {
    title: 'Page',
    commands: [
      { label: 'Print', action: async () => window.print() },
      { label: 'Go to the top', hint: 'Home', action: async () => window.scrollTo(0, 0) },
    ],
  },
]

export function CommandPalettePreview() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Commands
      </Button>
      <CommandPalette id={id} title="Commands" shortcut="k" groups={groups} />
    </>
  )
}
