import { Grid, Stack, TableOfContents } from '@studiolambda/design'
import { Blank } from 'docs:components/Blank'
import { Miniature } from 'docs:components/Miniature'

const headings = [
  { id: 'poster-tools', text: 'What you need', depth: 2 },
  { id: 'poster-wobble', text: 'Find the wobble', depth: 2 },
  { id: 'poster-spokes', text: 'Turn the spokes', depth: 3 },
  { id: 'poster-check', text: 'Check your work', depth: 2 },
]

export function TableOfContentsPreview() {
  return (
    <Miniature width={500} height={320}>
      <Grid columns="2:3" gap="large">
        <TableOfContents headings={headings} />
        <Stack gap="large">
          {headings.map(({ id }) => (
            <div key={id} id={id}>
              <Blank lines={3} />
            </div>
          ))}
        </Stack>
      </Grid>
    </Miniature>
  )
}
