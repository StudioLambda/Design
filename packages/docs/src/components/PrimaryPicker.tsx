'use client'

import { useState } from 'react'
import {
  Button,
  Checkbox,
  ColorPicker,
  Field,
  Grid,
  Progress,
  Slider,
  Stack,
  Switch,
} from '@studiolambda/design'

/**
 * Renders a choice of primary color, which the whole site takes at once, and
 * what it colors.
 */
export function PrimaryPicker() {
  const [color, setColor] = useState('#4f46e5')

  function pick(next: string) {
    setColor(next)
    document.documentElement.style.setProperty('--λ-color-primary', next)
  }

  function reset() {
    document.documentElement.style.removeProperty('--λ-color-primary')
  }

  return (
    <Grid columns={{ base: 1, wide: 2 }} gap="large">
      <Field label="Primary color" name="primary">
        <ColorPicker value={color} onChange={pick} />
      </Field>
      <Stack gap="medium" align="start">
        <Button variant="solid" onClick={reset}>
          Back to ink
        </Button>
        <Checkbox defaultChecked>Checked</Checkbox>
        <Switch defaultChecked>On</Switch>
        <Slider aria-label="Amount" defaultValue={60} />
        <Progress label="Progress" value={0.6} />
      </Stack>
    </Grid>
  )
}
