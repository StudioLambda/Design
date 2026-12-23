import { AppShellPage } from 'docs:pages/AppShellPage'
import { BoxPage } from 'docs:pages/BoxPage'
import { ContainerPage } from 'docs:pages/ContainerPage'
import { GridPage } from 'docs:pages/GridPage'
import { ScrollAreaPage } from 'docs:pages/ScrollAreaPage'
import { SectionPage } from 'docs:pages/SectionPage'
import { SeparatorPage } from 'docs:pages/SeparatorPage'
import { StackPage } from 'docs:pages/StackPage'
import { type Group } from 'docs:catalogue'

export const layout: Group = {
  title: 'Layout',
  summary: 'Where things go, and the space around them.',
  entries: [
    {
      title: 'AppShell',
      path: '/components/app-shell/',
      summary: 'The frame of an app, from the bar to the footer.',
      environment: 'server',
      preview: 'AppShellPreview',
      span: 6,
      height: 296,
      Content: AppShellPage,
    },
    {
      title: 'Section',
      path: '/components/section/',
      summary: 'A titled part of a page, or the page itself.',
      environment: 'server',
      preview: 'SectionPreview',
      span: 4,
      Content: SectionPage,
    },
    {
      title: 'Stack',
      path: '/components/stack/',
      summary: 'Even space between things in a line.',
      environment: 'server',
      preview: 'StackPreview',
      span: 2,
      height: 243,
      Content: StackPage,
    },
    {
      title: 'Box',
      path: '/components/box/',
      summary: 'A surface, room or a size. Cards are made of it.',
      environment: 'server',
      preview: 'BoxPreview',
      span: 2,
      height: 177,
      Content: BoxPage,
    },
    {
      title: 'Grid',
      path: '/components/grid/',
      summary: 'Columns that line up, and adapt to the room.',
      environment: 'server',
      preview: 'GridPreview',
      span: 4,
      Content: GridPage,
    },
    {
      title: 'Container',
      path: '/components/container/',
      summary: 'Centers the content of a page.',
      environment: 'server',
      preview: 'ContainerPreview',
      span: 2,
      Content: ContainerPage,
    },
    {
      title: 'ScrollArea',
      path: '/components/scroll-area/',
      summary: 'A region that scrolls, and shows that there is more.',
      environment: 'server',
      preview: 'ScrollAreaPreview',
      span: 2,
      height: 240,
      Content: ScrollAreaPage,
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
