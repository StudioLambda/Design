'use client'

import { useState } from 'react'
import { AnimatedNumber, Heading, Stack, Switch } from '@studiolambda/design'

export function AnimatedNumberFormat() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <Stack align="center">
      <Heading level={3} size="heading">
        <AnimatedNumber
          value={isYearly ? 24.5 : 29}
          format={{ style: 'currency', currency: 'EUR' }}
          locale="ca"
        />
      </Heading>
      <Switch checked={isYearly} onChange={(event) => setIsYearly(event.currentTarget.checked)}>
        Pay by the year
      </Switch>
    </Stack>
  )
}
