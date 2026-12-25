import { Archive, Pencil, Trash2 } from 'lucide-react'
import { Button, Stack } from '@studiolambda/design'
import styles from './Posters.module.css'

export function TooltipPreview() {
  return (
    <Stack gap="small" align="center">
      <div className={styles.tooltip}>Hide it from the list</div>
      <Stack direction="row" gap="small">
        <Button label="Rename" icon={<Pencil size={18} />} />
        <Button label="Archive" icon={<Archive size={18} />} />
        <Button label="Delete" icon={<Trash2 size={18} />} />
      </Stack>
    </Stack>
  )
}
