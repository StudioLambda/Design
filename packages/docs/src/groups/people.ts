import { AvatarPage } from 'docs:pages/AvatarPage'
import { AvatarGroupPage } from 'docs:pages/AvatarGroupPage'
import { ItemPage } from 'docs:pages/ItemPage'
import { type Group } from 'docs:catalogue'

export const people: Group = {
  title: 'People',
  summary: 'Who is here, and lists of them.',
  entries: [
    {
      title: 'Avatar',
      path: '/components/avatar/',
      summary: 'The picture of a person, or the initials.',
      environment: 'client',
      preview: 'AvatarPreview',
      span: 2,
      Content: AvatarPage,
    },
    {
      title: 'AvatarGroup',
      path: '/components/avatar-group/',
      summary: 'Several people in little room.',
      environment: 'server',
      preview: 'AvatarGroupPreview',
      span: 2,
      Content: AvatarGroupPage,
    },
    {
      title: 'Item',
      path: '/components/item/',
      summary: 'One thing in a list, with what it can do.',
      environment: 'server',
      preview: 'ItemPreview',
      span: 2,
      Content: ItemPage,
    },
  ],
}
