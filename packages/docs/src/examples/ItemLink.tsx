import { Avatar, Button, Item } from '@studiolambda/design'

export function ItemLink() {
  return (
    <Item
      style={{ width: 420 }}
      href="/components/avatar/"
      media={<Avatar name="Noor Haddad" aria-hidden />}
      title="Noor Haddad"
      description="Joined last week"
      actions={<Button>Message</Button>}
    />
  )
}
