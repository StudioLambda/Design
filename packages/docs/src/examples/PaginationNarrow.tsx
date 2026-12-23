import { Box, Pagination } from '@studiolambda/design'

export function PaginationNarrow() {
  return (
    <Box size="small">
      <Pagination page={3} total={12} href="?page={page}" />
    </Box>
  )
}
