import { Pagination } from '@studiolambda/design'

export function PaginationPreview() {
  return <Pagination page={6} total={12} href="?page={page}" />
}
