import { AccordionPage } from 'docs:pages/AccordionPage'
import { AnimatePage } from 'docs:pages/AnimatePage'
import { AnimatedNumberPage } from 'docs:pages/AnimatedNumberPage'
import { CarouselPage } from 'docs:pages/CarouselPage'
import { CheckListPage } from 'docs:pages/CheckListPage'
import { CodeBlockPage } from 'docs:pages/CodeBlockPage'
import { CoverPage } from 'docs:pages/CoverPage'
import { HeadingPage } from 'docs:pages/HeadingPage'
import { ImagePage } from 'docs:pages/ImagePage'
import { KbdPage } from 'docs:pages/KbdPage'
import { LinkPage } from 'docs:pages/LinkPage'
import { MarqueePage } from 'docs:pages/MarqueePage'
import { ProsePage } from 'docs:pages/ProsePage'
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
      Content: HeadingPage,
    },
    {
      title: 'Text',
      path: '/components/text/',
      summary: 'Text to read, and text that supports it.',
      environment: 'server',
      preview: 'TextPreview',
      Content: TextPage,
    },
    {
      title: 'Link',
      path: '/components/link/',
      summary: 'Goes somewhere else.',
      environment: 'server',
      preview: 'LinkPreview',
      Content: LinkPage,
    },
    {
      title: 'Cover',
      path: '/components/cover/',
      summary: 'Text and buttons over a picture.',
      environment: 'server',
      preview: 'CoverPreview',
      Content: CoverPage,
    },
    {
      title: 'Tile',
      path: '/components/tile/',
      summary: 'Something on display, and the way to it.',
      environment: 'server',
      preview: 'TilePreview',
      Content: TilePage,
    },
    {
      title: 'Accordion',
      path: '/components/accordion/',
      summary: 'Sections that open to show more.',
      environment: 'server',
      preview: 'AccordionPreview',
      Content: AccordionPage,
    },
    {
      title: 'Image',
      path: '/components/image/',
      summary: 'A picture that keeps its place while it loads.',
      environment: 'client',
      preview: 'ImagePreview',
      Content: ImagePage,
    },
    {
      title: 'CodeBlock',
      path: '/components/code-block/',
      summary: 'Code to read and to copy.',
      environment: 'client',
      preview: 'CodeBlockPreview',
      Content: CodeBlockPage,
    },
    {
      title: 'Prose',
      path: '/components/prose/',
      summary: 'A look for HTML from somewhere else.',
      environment: 'server',
      preview: 'ProsePreview',
      Content: ProsePage,
    },
    {
      title: 'Kbd',
      path: '/components/kbd/',
      summary: 'A key to press, in a text.',
      environment: 'server',
      preview: 'KbdPreview',
      Content: KbdPage,
    },
    {
      title: 'CheckList',
      path: '/components/check-list/',
      summary: 'What is included, with a tick for each.',
      environment: 'server',
      preview: 'CheckListPreview',
      Content: CheckListPage,
    },
    {
      title: 'AnimatedNumber',
      path: '/components/animated-number/',
      summary: 'A number that rolls when it changes.',
      environment: 'client',
      preview: 'AnimatedNumberPreview',
      Content: AnimatedNumberPage,
    },
    {
      title: 'Carousel',
      path: '/components/carousel/',
      summary: 'Slides in a row, to go through at will.',
      environment: 'client',
      preview: 'CarouselPreview',
      Content: CarouselPage,
    },
    {
      title: 'Animate',
      path: '/components/animate/',
      summary: 'Content that comes in as it scrolls into view.',
      environment: 'server',
      preview: 'AnimatePreview',
      Content: AnimatePage,
    },
    {
      title: 'Marquee',
      path: '/components/marquee/',
      summary: 'A row that moves slowly, such as logos.',
      environment: 'server',
      preview: 'MarqueePreview',
      Content: MarqueePage,
    },
  ],
}
