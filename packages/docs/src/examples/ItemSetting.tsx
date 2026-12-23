import { useId } from 'react'
import { Item, Switch } from '@studiolambda/design'

export function ItemSetting() {
  const id = useId()

  return (
    <Item
      style={{ width: 420 }}
      title={<span id={id}>Weekly summary</span>}
      description="One email every Monday."
      actions={<Switch aria-labelledby={id} defaultChecked />}
    />
  )
}
