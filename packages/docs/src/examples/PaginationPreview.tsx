import { Box, Pagination } from '@studiolambda/design'

export function PaginationPreview() {
  return (
    <Box size="small">
      <Pagination page={6} total={12} href="?page={page}" />
    </Box>
  )
}
