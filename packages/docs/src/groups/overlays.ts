import { DialogPage } from 'docs:pages/DialogPage'
import { MenuPage } from 'docs:pages/MenuPage'
import { PopoverPage } from 'docs:pages/PopoverPage'
import { ToasterPage } from 'docs:pages/ToasterPage'
import { TooltipPage } from 'docs:pages/TooltipPage'
import { type Group } from 'docs:catalogue'

export const overlays: Group = {
  title: 'Overlays',
  entries: [
    {
      title: 'Dialog',
      path: '/components/dialog/',
      summary: 'Asks for an answer before anything else.',
      environment: 'fallback',
      preview: 'DialogPreview',
      span: 2,
      Content: DialogPage,
    },
    {
      title: 'Popover',
      path: '/components/popover/',
      summary: 'Shows more beside the button that opens it.',
      environment: 'fallback',
      preview: 'PopoverPreview',
      span: 2,
      Content: PopoverPage,
    },
    {
      title: 'Tooltip',
      path: '/components/tooltip/',
      summary: 'Describes a control on hover and focus.',
      environment: 'client',
      preview: 'TooltipPreview',
      span: 2,
      Content: TooltipPage,
    },
    {
      title: 'Menu',
      path: '/components/menu/',
      summary: 'A list of actions behind a button.',
      environment: 'client',
      preview: 'MenuPreview',
      span: 2,
      Content: MenuPage,
    },
    {
      title: 'Toaster',
      path: '/components/toaster/',
      summary: 'Says what just happened, without interrupting.',
      environment: 'client',
      preview: 'ToasterPreview',
      span: 4,
      Content: ToasterPage,
    },
  ],
}
