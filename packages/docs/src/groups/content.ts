import { AccordionPage } from 'docs:pages/AccordionPage'
import { CardPage } from 'docs:pages/CardPage'
import { HeadingPage } from 'docs:pages/HeadingPage'
import { LinkPage } from 'docs:pages/LinkPage'
import { SeparatorPage } from 'docs:pages/SeparatorPage'
import { StackPage } from 'docs:pages/StackPage'
import { TextPage } from 'docs:pages/TextPage'
import { TilePage } from 'docs:pages/TilePage'
import { type Group } from 'docs:catalogue'

export const content: Group = {
  title: 'Content',
  summary: 'What a page says, and how it is laid out.',
  entries: [
    {
      title: 'Heading',
      path: '/components/heading/',
      summary: 'Names a page, a section or an item.',
      environment: 'server',
      preview: 'HeadingPreview',
      span: 4,
      Content: HeadingPage,
    },
    {
      title: 'Text',
      path: '/components/text/',
      summary: 'Text to read, and text that supports it.',
      environment: 'server',
      preview: 'TextPreview',
      span: 2,
      Content: TextPage,
    },
    {
      title: 'Link',
      path: '/components/link/',
      summary: 'Goes somewhere else.',
      environment: 'server',
      preview: 'LinkPreview',
      span: 2,
      Content: LinkPage,
    },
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
      title: 'Tile',
      path: '/components/tile/',
      summary: 'Something on display, and the way to it.',
      environment: 'server',
      preview: 'TilePreview',
      span: 4,
      Content: TilePage,
    },
    {
      title: 'Accordion',
      path: '/components/accordion/',
      summary: 'Sections that open to show more.',
      environment: 'server',
      preview: 'AccordionPreview',
      span: 2,
      Content: AccordionPage,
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
    {
      title: 'Stack',
      path: '/components/stack/',
      summary: 'Even space between things in a line.',
      environment: 'server',
      preview: 'StackPreview',
      span: 4,
      Content: StackPage,
    },
  ],
}
