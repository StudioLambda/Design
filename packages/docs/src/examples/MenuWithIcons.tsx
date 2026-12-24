import { useId } from 'react'
import { Ellipsis, Image, RectangleHorizontal } from 'lucide-react'
import { Button, Menu, MenuItem } from '@studiolambda/design'

export function MenuWithIcons() {
  const id = useId()

  return (
    <div>
      <Button label="Go to" icon={<Ellipsis size={18} />} popoverTarget={id} aria-haspopup="menu" />
      <Menu id={id} label="Go to">
        <MenuItem href="/components/button/">
          <RectangleHorizontal size={18} />
          Button
        </MenuItem>
        <MenuItem href="/components/tile/">
          <Image size={18} />
          Tile
        </MenuItem>
      </Menu>
    </div>
  )
}
