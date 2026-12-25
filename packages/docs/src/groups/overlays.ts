import { DialogPage } from 'docs:pages/DialogPage'
import { LightboxPage } from 'docs:pages/LightboxPage'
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
      keywords: 'modal drawer sheet',
      environment: 'client',
      preview: 'DialogPreview',
      height: 211,
      Content: DialogPage,
    },
    {
      title: 'Popover',
      path: '/components/popover/',
      summary: 'Shows more beside the button that opens it.',
      keywords: 'dropdown',
      environment: 'fallback',
      preview: 'PopoverPreview',
      height: 207,
      Content: PopoverPage,
    },
    {
      title: 'Tooltip',
      path: '/components/tooltip/',
      summary: 'Describes a control on hover and focus.',
      keywords: 'hint',
      environment: 'client',
      preview: 'TooltipPreview',
      height: 82,
      Content: TooltipPage,
    },
    {
      title: 'Lightbox',
      path: '/components/lightbox/',
      summary: 'Pictures at full size, each out of its place in the page.',
      keywords: 'gallery zoom',
      environment: 'client',
      preview: 'LightboxPreview',
      height: 208,
      Content: LightboxPage,
    },
  ],
}
