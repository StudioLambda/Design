import { Box, CodeBlock } from '@studiolambda/design'

export function CodeBlockHighlighted() {
  return (
    <Box size="medium">
      <CodeBlock label="Terminal">
        <b>npm</b> install @studiolambda/design{'\n'}
        <b>npm</b> run dev
      </CodeBlock>
    </Box>
  )
}
