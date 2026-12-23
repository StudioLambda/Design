import { Box, Prose } from '@studiolambda/design'

const html = `
<h2>Before you start</h2>
<p>Install the <a href="#package">package</a> and import its styles <strong>once</strong>.</p>
<ul>
  <li>Set <code>--λ-font-sans</code> to your font.</li>
  <li>Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search.</li>
</ul>
`

export function ProsePreview() {
  return (
    <Box size="medium">
      <Prose dangerouslySetInnerHTML={{ __html: html }} />
    </Box>
  )
}
