import { CardPage } from 'docs:pages/CardPage'
import { SeparatorPage } from 'docs:pages/SeparatorPage'
import { StackPage } from 'docs:pages/StackPage'
import { type Group } from 'docs:catalogue'

export const layout: Group = {
  title: 'Layout',
  entries: [
    {
      title: 'Card',
      path: '/components/card/',
      summary: 'A surface for content that belongs together.',
      environment: 'server',
      preview: 'CardPreview',
      span: 4,
      Content: CardPage,
    },
    {
      title: 'Stack',
      path: '/components/stack/',
      summary: 'Even space between things in a line.',
      environment: 'server',
      preview: 'StackPreview',
      span: 2,
      Content: StackPage,
    },
    {
      title: 'Separator',
      path: '/components/separator/',
      summary: 'A hairline between two groups.',
      environment: 'server',
      preview: 'SeparatorPreview',
      span: 2,
      Content: SeparatorPage,
    },
  ],
}
