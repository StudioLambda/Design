import { Archive, Pencil, Trash2 } from 'lucide-react'
import { Box, Button, MenuItem, Separator, Stack } from '@studiolambda/design'
import styles from './Posters.module.css'

export function MenuPreview() {
  return (
    <Stack gap="small" align="start">
      <Button>Project</Button>
      <Box surface="float" className={styles.menu} role="menu">
        <MenuItem className={styles.current}>
          <Pencil size={18} />
          Rename
        </MenuItem>
        <MenuItem>
          <Archive size={18} />
          Archive
        </MenuItem>
        <Separator />
        <MenuItem variant="danger">
          <Trash2 size={18} />
          Delete
        </MenuItem>
      </Box>
    </Stack>
  )
}
