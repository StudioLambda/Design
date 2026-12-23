'use client'

import { useState } from 'react'
import { Box, Header, NavigationLink, Stack, Text } from '@studiolambda/design'

const links = ['Home', 'Writing', 'Photos', 'Projects']

export function HeaderBottom() {
  const [current, setCurrent] = useState('Home')

  return (
    <div style={{ height: 240, overflow: 'auto' }}>
      <Box padding="large">
        <Stack>
          <Text>Close to the thumb, the bar suits a site with a few pages.</Text>
          <Text>Press a link and the highlight slides to it, from wherever it is.</Text>
          <Text>The bar is only as wide as its links, so the page shows on both sides.</Text>
          <Text>At the end of the page it has a place of its own, below the last line.</Text>
        </Stack>
      </Box>
      <Header placement="bottom">
        {links.map((link) => (
          <NavigationLink
            key={link}
            href={`#${link.toLowerCase()}`}
            aria-current={link === current ? 'page' : undefined}
            onClick={() => setCurrent(link)}>
            {link}
          </NavigationLink>
        ))}
      </Header>
    </div>
  )
}
