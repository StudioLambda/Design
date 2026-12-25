import { Pagination, Stack } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'

export function PaginationPreview() {
  return (
    <Miniature width={520} height={300}>
      <Stack gap="large">
        <Blank block={150} lines={2} />
        <Pagination page={6} total={12} href="?page={page}" />
      </Stack>
    </Miniature>
  )
}
