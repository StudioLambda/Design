import { ActionButtonPage } from 'docs:pages/ActionButtonPage'
import { ButtonPage } from 'docs:pages/ButtonPage'
import { CommandPalettePage } from 'docs:pages/CommandPalettePage'
import { IconButtonPage } from 'docs:pages/IconButtonPage'
import { MenuPage } from 'docs:pages/MenuPage'
import { type Group } from 'docs:catalogue'

export const actions: Group = {
  title: 'Actions',
  summary: 'Things to do, and ways to find them.',
  entries: [
    {
      title: 'Button',
      path: '/components/button/',
      summary: 'Does something on this page.',
      environment: 'server',
      preview: 'ButtonPreview',
      span: 2,
      Content: ButtonPage,
    },
    {
      title: 'IconButton',
      path: '/components/icon-button/',
      summary: 'A button that is only an icon.',
      environment: 'server',
      preview: 'IconButtonPreview',
      span: 2,
      Content: IconButtonPage,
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
      title: 'ActionButton',
      path: '/components/action-button/',
      summary: 'A button that waits for its action.',
      environment: 'client',
      preview: 'ActionButtonPreview',
      span: 4,
      Content: ActionButtonPage,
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
