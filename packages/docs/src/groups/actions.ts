import { ButtonPage } from 'docs:pages/ButtonPage'
import { CommandPalettePage } from 'docs:pages/CommandPalettePage'
import { MenuPage } from 'docs:pages/MenuPage'
import { type Group } from 'docs:catalogue'

export const actions: Group = {
  title: 'Actions',
  summary: 'Things to do, and ways to find them.',
  entries: [
    {
      title: 'Button',
      path: '/components/button/',
      summary: 'Does something, and waits until it is done.',
      environment: 'server',
      preview: 'ButtonPreview',
      height: 104,
      Content: ButtonPage,
    },
    {
      title: 'Menu',
      path: '/components/menu/',
      summary: 'A list of actions behind a button.',
      keywords: 'dropdown context actions',
      environment: 'client',
      preview: 'MenuPreview',
      height: 209,
      Content: MenuPage,
    },
    {
      title: 'CommandPalette',
      path: '/components/command-palette/',
      summary: 'Searches everything the app can do.',
      keywords: 'search spotlight',
      environment: 'client',
      preview: 'CommandPalettePreview',
      height: 201,
      Content: CommandPalettePage,
    },
  ],
}
