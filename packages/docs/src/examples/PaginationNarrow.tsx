import { Pagination } from '@studiolambda/design'

export function PaginationNarrow() {
  return (
    <div style={{ width: 272 }}>
      <Pagination page={3} total={12} href="?page={page}" />
    </div>
  )
}
