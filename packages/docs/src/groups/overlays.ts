import { DialogPage } from 'docs:pages/DialogPage'
import { DrawerPage } from 'docs:pages/DrawerPage'
import { PopoverPage } from 'docs:pages/PopoverPage'
import { TooltipPage } from 'docs:pages/TooltipPage'
import { type Group } from 'docs:catalogue'

export const overlays: Group = {
  title: 'Overlays',
  summary: 'More, on top of the page and only when asked for.',
  entries: [
    {
      title: 'Dialog',
      path: '/components/dialog/',
      summary: 'Asks for an answer before anything else.',
      environment: 'fallback',
      preview: 'DialogPreview',
      span: 4,
      Content: DialogPage,
    },
    {
      title: 'Drawer',
      path: '/components/drawer/',
      summary: 'Holds more than a dialog, at an edge of the screen.',
      environment: 'client',
      preview: 'DrawerPreview',
      span: 2,
      Content: DrawerPage,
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
      span: 4,
      Content: TooltipPage,
    },
  ],
}
