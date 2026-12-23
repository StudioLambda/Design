import { BreadcrumbsPage } from 'docs:pages/BreadcrumbsPage'
import { HeaderPage } from 'docs:pages/HeaderPage'
import { PaginationPage } from 'docs:pages/PaginationPage'
import { SidebarPage } from 'docs:pages/SidebarPage'
import { TablePage } from 'docs:pages/TablePage'
import { type Group } from 'docs:catalogue'

export const navigation: Group = {
  title: 'Navigation',
  entries: [
    {
      title: 'Header',
      path: '/components/header/',
      summary: 'The bar of an app, always in view.',
      environment: 'server',
      preview: 'HeaderPreview',
      span: 4,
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
      title: 'Table',
      path: '/components/table/',
      summary: 'Rows to look up and compare.',
      environment: 'server',
      preview: 'TablePreview',
      span: 2,
      Content: TablePage,
    },
    {
      title: 'Sidebar',
      path: '/components/sidebar/',
      summary: 'The navigation of an app, at the side.',
      environment: 'server',
      preview: 'SidebarPreview',
      span: 4,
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
  ],
}
