'use client'

import { useState } from 'react'
import { Box, Button, Header, HeaderMark, NavigationLink, Text } from '@studiolambda/design'

export function HeaderViews() {
  const [isArticle, setIsArticle] = useState(false)

  return (
    <div style={{ height: 200, display: 'flex', flexDirection: 'column' }}>
      <Box padding="large">
        <Text>Open Writing, and the bar turns into that of an article.</Text>
      </Box>
      <Header
        placement="bottom"
        view={isArticle ? 'article' : 'links'}
        brand={isArticle && <Button onClick={() => setIsArticle(false)}>Back</Button>}
        actions={
          isArticle && (
            <Button variant="bare">
              <HeaderMark />
              What you need to true a wheel
            </Button>
          )
        }>
        {!isArticle && (
          <>
            <NavigationLink href="#home">Home</NavigationLink>
            <NavigationLink href="#writing" aria-current="page" onClick={() => setIsArticle(true)}>
              Writing
            </NavigationLink>
            <NavigationLink href="#photos">Photos</NavigationLink>
          </>
        )}
      </Header>
    </div>
  )
}
