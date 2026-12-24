import { type CheckListProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the props of CheckList.
 */
export function CheckListPage() {
  return <PropList<CheckListProps, 'ul'> element="ul" items={{}} />
}
