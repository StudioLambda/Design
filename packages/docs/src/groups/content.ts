import { AccordionPage } from 'docs:pages/AccordionPage'
import { HeadingPage } from 'docs:pages/HeadingPage'
import { ImagePage } from 'docs:pages/ImagePage'
import { KbdPage } from 'docs:pages/KbdPage'
import { LinkPage } from 'docs:pages/LinkPage'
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
      span: 2,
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
      title: 'Image',
      path: '/components/image/',
      summary: 'A picture that keeps its place while it loads.',
      environment: 'client',
      preview: 'ImagePreview',
      span: 4,
      Content: ImagePage,
    },
    {
      title: 'Kbd',
      path: '/components/kbd/',
      summary: 'A key to press, in a text.',
      environment: 'server',
      preview: 'KbdPreview',
      span: 2,
      Content: KbdPage,
    },
  ],
}
