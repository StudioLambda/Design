'use client'

import { useState } from 'react'
import {
  Button,
  Header,
  Heading,
  Popover,
  Stack,
  TableOfContents,
  Text,
  type TableOfContentsHeading,
} from '@studiolambda/design'

const headings = [
  { id: 'leak', text: 'Find the leak', depth: 2 },
  { id: 'water', text: 'With water', depth: 3 },
  { id: 'patch', text: 'Put the patch on', depth: 2 },
  { id: 'pump', text: 'Pump it up', depth: 2 },
]

export function TableOfContentsFloating() {
  const [heading, setHeading] = useState<TableOfContentsHeading>()

  return (
    <div>
      <Stack id="tube">
        <Heading level={2} size="subhead" id="leak">
          Find the leak
        </Heading>
        <Text>Take the tube out and pump it up. Listen, and hold it close to your cheek.</Text>
        <Text>Most holes are on the outside, where a thorn or a piece of glass came in.</Text>
        <Heading level={3} size="subhead" id="water">
          With water
        </Heading>
        <Text>Still nothing? Pull the tube through a bucket and look for the bubbles.</Text>
        <Text>Dry it well after that, because no patch holds on a wet tube.</Text>
        <Heading level={2} size="subhead" id="patch">
          Put the patch on
        </Heading>
        <Text>Sand the place until it is dull, and spread the glue wider than the patch.</Text>
        <Text>Wait until the glue is dry to the touch, and only then press the patch on.</Text>
        <Heading level={2} size="subhead" id="pump">
          Pump it up
        </Heading>
        <Text>Feel the inside of the tire first. What made the hole may still be there.</Text>
        <Text>Put the tube back with a little air in it, so that it does not fold.</Text>
      </Stack>
      <Header
        placement="bottom"
        // Clear of the bar of this site, which is at the edge.
        style={{ insetBlockEnd: 96 }}
        brand={<a href="#guides">Guides</a>}
        actions={
          <Button
            popoverTarget="contents"
            aria-label={heading && `Contents, now reading ${heading.text}`}
            style={{ width: 160 }}>
            {heading?.text ?? 'Contents'}
          </Button>
        }
      />
      <Popover id="contents" style={{ width: 280 }}>
        <TableOfContents headings={headings} article="tube" onChange={setHeading} />
      </Popover>
    </div>
  )
}
