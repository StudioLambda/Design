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
      environment: 'client',
      preview: 'HeaderPreview',
      span: 6,
      Content: HeaderPage,
    },
    {
      title: 'Breadcrumbs',
      path: '/components/breadcrumbs/',
      summary: 'The path to this page.',
      environment: 'server',
      preview: 'BreadcrumbsPreview',
      span: 2,
      Content: BreadcrumbsPage,
    },
    {
      title: 'Sidebar',
      path: '/components/sidebar/',
      summary: 'The navigation of an app, at the side.',
      environment: 'client',
      preview: 'SidebarPreview',
      span: 4,
      height: 182,
      Content: SidebarPage,
    },
    {
      title: 'Pagination',
      path: '/components/pagination/',
      summary: 'Links to the pages of a long list.',
      environment: 'server',
      preview: 'PaginationPreview',
      span: 4,
      Content: PaginationPage,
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
    {
      title: 'Stepper',
      path: '/components/stepper/',
      summary: 'The steps of something, and which one it is at.',
      environment: 'server',
      preview: 'StepperPreview',
      span: 6,
      Content: StepperPage,
    },
    {
      title: 'TableOfContents',
      path: '/components/table-of-contents/',
      summary: 'The headings of an article, and which one is being read.',
      environment: 'client',
      preview: 'TableOfContentsPreview',
      span: 6,
      height: 311,
      Content: TableOfContentsPage,
    },
  ],
}
