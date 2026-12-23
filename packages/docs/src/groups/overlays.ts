import { DialogPage } from 'docs:pages/DialogPage'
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
      summary: 'Asks for an answer in the centre, or holds more in a drawer from a side.',
      environment: 'client',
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
  ],
}
