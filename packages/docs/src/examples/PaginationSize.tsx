import { Box, Pagination, Stack } from '@studiolambda/design'

export function PaginationSize() {
  return (
    <Box size="reading">
      <Stack gap="large">
        <Pagination size="small" aria-label="Small" page={6} total={12} href="?page={page}" />
        <Pagination size="medium" aria-label="Medium" page={6} total={12} href="?page={page}" />
        <Pagination size="large" aria-label="Large" page={6} total={12} href="?page={page}" />
      </Stack>
    </Box>
  )
}
