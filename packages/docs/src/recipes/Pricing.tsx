'use client'

import { useState } from 'react'
import {
  AnimatedNumber,
  Box,
  Button,
  CheckList,
  DescriptionItem,
  DescriptionList,
  Grid,
  Heading,
  Section,
  SegmentedControl,
  Stack,
  Text,
} from '@studiolambda/design'

const periods = [
  { value: 'month', label: 'Monthly' },
  { value: 'year', label: 'Yearly' },
]

const plans = [
  {
    name: 'Bench',
    text: 'For one person and one bench.',
    month: 0,
    year: 0,
    features: ['30 tickets a month', 'Printed tags', 'Photos on arrival'],
  },
  {
    name: 'Shop',
    text: 'For a counter and a few benches.',
    month: 29,
    year: 24,
    isUsual: true,
    features: ['Tickets without a limit', 'Texts and quotes', 'Parts and stock', '5 people'],
  },
  {
    name: 'Branches',
    text: 'For more than one address.',
    month: 79,
    year: 66,
    features: ['Everything in Shop', 'Move jobs between shops', 'Reports by shop', '25 people'],
  },
]

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const

export function Pricing() {
  const [period, setPeriod] = useState('month')
  const isYearly = period === 'year'

  return (
    <Section
      id="pricing"
      align="center"
      title="One price for the whole shop"
      description="Start on Bench and move up when you need to. Pay by the year and two months are free."
      actions={
        <SegmentedControl
          aria-label="Billing period"
          options={periods}
          value={period}
          onChange={setPeriod}
        />
      }
      gap="huge">
      <Grid as="ul" columns={{ base: 1, wide: 3 }} gap="huge">
        {plans.map(({ name, text, month, year, isUsual = false, features }) => (
          <Box key={name} as="li" surface="panel">
            <Stack gap="large">
              <Stack gap="tiny">
                <Stack direction="row" gap="small" justify="between">
                  <Heading level={3}>{name}</Heading>
                  {isUsual && (
                    <Text as="span" size="caption" tone="soft">
                      Most shops
                    </Text>
                  )}
                </Stack>
                <Text size="small" tone="soft">
                  {text}
                </Text>
              </Stack>
              <DescriptionList variant="stats">
                <DescriptionItem term={isYearly ? 'A month, paid yearly' : 'A month'}>
                  <AnimatedNumber value={isYearly ? year : month} format={euros} />
                </DescriptionItem>
              </DescriptionList>
              <Button variant={isUsual ? 'solid' : 'soft'} href="#start">
                Choose {name}
              </Button>
              <CheckList>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </CheckList>
            </Stack>
          </Box>
        ))}
      </Grid>
    </Section>
  )
}
