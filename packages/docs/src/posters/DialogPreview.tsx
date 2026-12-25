import { Box, Button, Heading, Stack, Text } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'
import styles from './Posters.module.css'

export function DialogPreview() {
  return (
    <Miniature width={440} height={290}>
      <Blank block={110} lines={6} />
      <div className={styles.veil}>
        <Box surface="float" style={{ width: 330 }}>
          <Stack>
            <Heading level={4} size="subhead">
              Delete the project?
            </Heading>
            <Text size="small" tone="soft">
              Its files go too, and you cannot bring them back.
            </Text>
            <Stack direction="row" gap="small" justify="end">
              <Button>Cancel</Button>
              <Button variant="solid">Delete</Button>
            </Stack>
          </Stack>
        </Box>
      </div>
    </Miniature>
  )
}
