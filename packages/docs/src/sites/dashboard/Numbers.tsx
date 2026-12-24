import { AnimatedNumber, DescriptionItem, DescriptionList, Trend } from '@studiolambda/design'
import { beds, periods, taken } from './data'

const pricePerNight = 54
const pricePerNightBefore = 52
const percent = { style: 'percent' } as const
const euros = {
  style: 'currency',
  currency: 'EUR',
  notation: 'compact',
  maximumFractionDigits: 1,
} as const

function toTotal(values: readonly number[] = []) {
  return values.reduce((total, value) => total + value, 0)
}

const nights = toTotal(periods[0]?.booked)
const nightsBefore = toTotal(periods[0]?.bookedBefore)

const income = nights * pricePerNight
const incomeBefore = nightsBefore * pricePerNightBefore

function toGrowth(now: number, before: number) {
  return `${Math.round((now / before - 1) * 100)}%`
}

interface NumbersProps {
  readonly expected: number
  readonly late: number
}

export function Numbers({ expected, late }: NumbersProps) {
  return (
    <DescriptionList variant="stats" size="large">
      <DescriptionItem
        term="Still to arrive"
        description={late === 0 ? 'Nobody is late' : `${late} late`}>
        <AnimatedNumber value={expected} />
      </DescriptionItem>
      <DescriptionItem term="Beds taken tonight" description={`${beds - taken} free`}>
        <AnimatedNumber value={taken / beds} format={percent} />
      </DescriptionItem>
      <DescriptionItem
        term="Nights this week"
        description={
          <>
            <Trend direction="up">{toGrowth(nights, nightsBefore)}</Trend> on last year
          </>
        }>
        <AnimatedNumber value={nights} />
      </DescriptionItem>
      <DescriptionItem
        term="Income this week"
        description={
          <>
            <Trend direction="up">{toGrowth(income, incomeBefore)}</Trend> on last year
          </>
        }>
        <AnimatedNumber value={income} format={euros} />
      </DescriptionItem>
    </DescriptionList>
  )
}
