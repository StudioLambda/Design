import { BreadcrumbsPage } from 'docs:pages/BreadcrumbsPage'
import { HeaderPage } from 'docs:pages/HeaderPage'
import { PaginationPage } from 'docs:pages/PaginationPage'
import { SidebarPage } from 'docs:pages/SidebarPage'
import { StepperPage } from 'docs:pages/StepperPage'
import { TableOfContentsPage } from 'docs:pages/TableOfContentsPage'
import { TabsPage } from 'docs:pages/TabsPage'
import { type Group } from 'docs:catalogue'

export const navigation: Group = {
  title: 'Navigation',
  summary: 'Where to go, and where this is.',
  entries: [
    {
      title: 'Header',
      path: '/components/header/',
      summary: 'The bar of an app, always in view.',
      keywords: 'navbar topbar',
      environment: 'client',
      preview: 'HeaderPreview',
      isWide: true,
      height: 183,
      Content: HeaderPage,
    },
    {
      title: 'Breadcrumbs',
      path: '/components/breadcrumbs/',
      summary: 'The path to this page.',
      environment: 'server',
      preview: 'BreadcrumbsPreview',
      isWide: true,
      height: 183,
      Content: BreadcrumbsPage,
    },
    {
      title: 'Sidebar',
      path: '/components/sidebar/',
      summary: 'The navigation of an app, at the side.',
      keywords: 'navigation drawer',
      environment: 'client',
      preview: 'SidebarPreview',
      isWide: true,
      height: 189,
      Content: SidebarPage,
    },
    {
      title: 'Pagination',
      path: '/components/pagination/',
      summary: 'Links to the pages of a long list.',
      keywords: 'pages',
      environment: 'server',
      preview: 'PaginationPreview',
      isWide: true,
      height: 185,
      Content: PaginationPage,
    },
    {
      title: 'Tabs',
      path: '/components/tabs/',
      summary: 'Shows one of several panels at a time.',
      environment: 'client',
      preview: 'TabsPreview',
      height: 104,
      Content: TabsPage,
    },
    {
      title: 'Stepper',
      path: '/components/stepper/',
      summary: 'The steps of something, and which one it is at.',
      keywords: 'wizard steps',
      environment: 'server',
      preview: 'StepperPreview',
      isWide: true,
      height: 171,
      Content: StepperPage,
    },
    {
      title: 'TableOfContents',
      path: '/components/table-of-contents/',
      summary: 'The headings of an article, and which one is being read.',
      keywords: 'contents outline',
      environment: 'client',
      preview: 'TableOfContentsPreview',
      height: 205,
      Content: TableOfContentsPage,
    },
  ],
}
