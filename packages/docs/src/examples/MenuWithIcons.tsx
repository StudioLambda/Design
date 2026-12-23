import { useId } from 'react'
import { IconButton, Menu, MenuItem } from '@studiolambda/design'

function Icon({ path }: { readonly path: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export function MenuWithIcons() {
  const id = useId()

  return (
    <div>
      <IconButton
        label="Go to"
        icon={<Icon path="M4 9v.01M9 9v.01M14 9v.01" />}
        popoverTarget={id}
        aria-haspopup="menu"
      />
      <Menu id={id} label="Go to">
        <MenuItem href="/components/button/">
          <Icon path="M5 6h8a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6Z" />
          Button
        </MenuItem>
        <MenuItem href="/components/tile/">
          <Icon path="M3 4h12v10H3z" />
          Tile
        </MenuItem>
      </Menu>
    </div>
  )
}
