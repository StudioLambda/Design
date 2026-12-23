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
      span: 2,
      Content: ButtonPage,
    },
    {
      title: 'Menu',
      path: '/components/menu/',
      summary: 'A list of actions behind a button.',
      environment: 'client',
      preview: 'MenuPreview',
      span: 2,
      Content: MenuPage,
    },
    {
      title: 'CommandPalette',
      path: '/components/command-palette/',
      summary: 'Searches everything the app can do.',
      environment: 'client',
      preview: 'CommandPalettePreview',
      span: 2,
      Content: CommandPalettePage,
    },
  ],
}
