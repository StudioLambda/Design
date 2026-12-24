import { Search } from 'lucide-react'
import { Input } from '@studiolambda/design'

export function InputIcon() {
  return (
    <Input
      type="search"
      aria-label="Search the archive"
      icon={<Search size={18} />}
      defaultValue="Lighthouse"
    />
  )
}
