import { Box, CodeBlock } from '@studiolambda/design'

const code = `import { Button } from '@studiolambda/design'

export function Save() {
  return <Button variant="solid" action={save}>Save the changes</Button>
}`

export function CodeBlockPreview() {
  return (
    <Box size="medium">
      <CodeBlock label="Save.tsx">{code}</CodeBlock>
    </Box>
  )
}
