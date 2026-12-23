import { Pagination, Stack } from '@studiolambda/design'

export function PaginationSlots() {
  return (
    <Stack gap="medium" style={{ width: '100%' }}>
      <Pagination aria-label="At the start" page={1} total={12} href="?page={page}" />
      <Pagination aria-label="In the middle" page={6} total={12} href="?page={page}" />
      <Pagination aria-label="At the end" page={12} total={12} href="?page={page}" />
    </Stack>
  )
}
