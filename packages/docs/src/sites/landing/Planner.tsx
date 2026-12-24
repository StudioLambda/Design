'use client'

import { useState } from 'react'
import {
  AnimatedNumber,
  Chart,
  DescriptionItem,
  DescriptionList,
  Grid,
  Heading,
  Item,
  Section,
  SegmentedControl,
  Stack,
  Text,
  Timeline,
} from '@studiolambda/design'
import { toClimb, toDistance, walks } from './walks'

const options = walks.map(({ days }) => ({ value: days, label: `${days} days` }))
const metres = { style: 'unit', unit: 'meter' } as const
const kilometres = { style: 'unit', unit: 'kilometer' } as const

export function Planner() {
  const [days, setDays] = useState('5')
  const walk = walks.find((walk) => walk.days === days)

  if (walk === undefined) {
    return null
  }

  const { name, text, step, heights, stages } = walk

  return (
    <Section
      id="plan"
      titleSize="title"
      title="How long have you got?"
      gap="huge"
      actions={
        <SegmentedControl
          aria-label="Length of the walk"
          options={options}
          value={days}
          onChange={setDays}
        />
      }>
      <Chart
        size="large"
        min={1000}
        label={`Height along ${name}`}
        labels={heights.map((_, index) => `${index * step} km`)}
        series={[{ name: 'above the sea', values: heights }]}
        format={metres}
      />
      <Grid columns={{ base: 1, wide: 2 }} gap="huge">
        <Stack gap="large">
          <Stack gap="small">
            <Heading level={3} size="heading">
              {name}
            </Heading>
            <Text tone="soft">{text}</Text>
          </Stack>
          <DescriptionList variant="stats">
            <DescriptionItem term="To walk">
              <AnimatedNumber value={toDistance(walk)} format={kilometres} />
            </DescriptionItem>
            <DescriptionItem term="To climb">
              <AnimatedNumber value={toClimb(walk)} format={metres} />
            </DescriptionItem>
          </DescriptionList>
        </Stack>
        <Timeline>
          {stages.map(({ hut, distance }) => (
            <Item key={hut} as="li" title={hut} actions={`${distance} km`} />
          ))}
        </Timeline>
      </Grid>
    </Section>
  )
}
