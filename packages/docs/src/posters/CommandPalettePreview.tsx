import { Search } from 'lucide-react'
import { Box, Kbd, MenuItem, Separator, Text } from '@studiolambda/design'
import styles from './Posters.module.css'

export function CommandPalettePreview() {
  return (
    <Box surface="float" className={`${styles.menu} ${styles.palette}`}>
      <div className={styles.search}>
        <Search size={18} />
        <Text size="small" tone="soft">
          Search commands
        </Text>
      </div>
      <Separator />
      <MenuItem className={styles.current}>
        New project
        <Kbd className={styles.end}>N</Kbd>
      </MenuItem>
      <MenuItem>
        Invite a person
        <Kbd className={styles.end}>I</Kbd>
      </MenuItem>
      <MenuItem>
        Go to settings
        <Kbd className={styles.end}>S</Kbd>
      </MenuItem>
    </Box>
  )
}
