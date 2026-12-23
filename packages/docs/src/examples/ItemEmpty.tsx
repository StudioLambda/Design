import { Button, Item } from '@studiolambda/design'

export function ItemEmpty() {
  return (
    <Item
      direction="column"
      media={
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor">
          <path strokeWidth="1.75" d="M2.5 5.5V14h13V6H9L7.5 4H2.5Z" />
        </svg>
      }
      title="No projects yet"
      description="A project keeps the files and the people of one piece of work together."
      actions={<Button variant="solid">New project</Button>}
    />
  )
}
