import { ActionButtonPage } from 'docs:pages/ActionButtonPage'
import { ButtonPage } from 'docs:pages/ButtonPage'
import { IconButtonPage } from 'docs:pages/IconButtonPage'
import { SpinnerPage } from 'docs:pages/SpinnerPage'
import { type Group } from 'docs:catalogue'

export const actions: Group = {
  title: 'Actions',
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
      title: 'ActionButton',
      path: '/components/action-button/',
      summary: 'A button that waits for its action.',
      environment: 'client',
      preview: 'ActionButtonPreview',
      span: 4,
      Content: ActionButtonPage,
    },
    {
      title: 'Spinner',
      path: '/components/spinner/',
      summary: 'Shows that work is under way.',
      environment: 'server',
      preview: 'SpinnerPreview',
      span: 2,
      Content: SpinnerPage,
    },
  ],
}
