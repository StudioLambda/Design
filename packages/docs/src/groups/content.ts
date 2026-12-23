import { BadgePage } from 'docs:pages/BadgePage'
import { HeadingPage } from 'docs:pages/HeadingPage'
import { LinkPage } from 'docs:pages/LinkPage'
import { TextPage } from 'docs:pages/TextPage'
import { type Group } from 'docs:catalogue'

export const content: Group = {
  title: 'Content',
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
      title: 'Badge',
      path: '/components/badge/',
      summary: 'A short label for a status or a category.',
      environment: 'server',
      preview: 'BadgePreview',
      span: 4,
      Content: BadgePage,
    },
  ],
}
