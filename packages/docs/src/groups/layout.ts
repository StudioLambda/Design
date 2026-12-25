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
      keywords: 'layout frame',
      environment: 'server',
      preview: 'AppShellPreview',
      isWide: true,
      height: 206,
      Content: AppShellPage,
    },
    {
      title: 'Section',
      path: '/components/section/',
      summary: 'A titled part of a page, or the page itself.',
      keywords: 'title header',
      environment: 'server',
      preview: 'SectionPreview',
      height: 207,
      Content: SectionPage,
    },
    {
      title: 'Stack',
      path: '/components/stack/',
      summary: 'Even space between things in a line.',
      keywords: 'flex row column',
      environment: 'server',
      preview: 'StackPreview',
      height: 291,
      Content: StackPage,
    },
    {
      title: 'Box',
      path: '/components/box/',
      summary: 'A surface, room or a size. Cards are made of it.',
      keywords: 'card surface panel',
      environment: 'server',
      preview: 'BoxPreview',
      height: 193,
      Content: BoxPage,
    },
    {
      title: 'Grid',
      path: '/components/grid/',
      summary: 'Columns that line up, and adapt to the room.',
      environment: 'server',
      preview: 'GridPreview',
      height: 191,
      Content: GridPage,
    },
    {
      title: 'Container',
      path: '/components/container/',
      summary: 'Centers the content of a page.',
      keywords: 'width',
      environment: 'server',
      preview: 'ContainerPreview',
      height: 92,
      Content: ContainerPage,
    },
    {
      title: 'ScrollArea',
      path: '/components/scroll-area/',
      summary: 'A region that scrolls, and shows that there is more.',
      environment: 'server',
      preview: 'ScrollAreaPreview',
      height: 240,
      Content: ScrollAreaPage,
    },
    {
      title: 'Separator',
      path: '/components/separator/',
      summary: 'A hairline between two groups.',
      keywords: 'divider line',
      environment: 'server',
      preview: 'SeparatorPreview',
      height: 84,
      Content: SeparatorPage,
    },
  ],
}
