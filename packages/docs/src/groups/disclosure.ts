import { AccordionPage } from 'docs:pages/AccordionPage'
import { SegmentedControlPage } from 'docs:pages/SegmentedControlPage'
import { TabsPage } from 'docs:pages/TabsPage'
import { type Group } from 'docs:catalogue'

export const disclosure: Group = {
  title: 'Disclosure',
  entries: [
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
      title: 'SegmentedControl',
      path: '/components/segmented-control/',
      summary: 'Picks one of a few options.',
      environment: 'client',
      preview: 'SegmentedControlPreview',
      span: 2,
      Content: SegmentedControlPage,
    },
    {
      title: 'Tabs',
      path: '/components/tabs/',
      summary: 'Shows one of several panels at a time.',
      environment: 'client',
      preview: 'TabsPreview',
      span: 2,
      Content: TabsPage,
    },
  ],
}
