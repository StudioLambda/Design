export interface Stage {
  readonly hut: string
  readonly distance: number
}

export interface Walk {
  readonly days: string
  readonly name: string
  readonly text: string
  readonly extras: readonly string[]
  readonly isFirst?: boolean
  readonly price: number
  // How far apart the heights are, in kilometres.
  readonly step: number
  readonly heights: readonly number[]
  readonly stages: readonly Stage[]
}

export const walks: readonly Walk[] = [
  {
    days: '3',
    name: 'The lakes',
    text: 'A long weekend, with water at every stop.',
    extras: ['Your bag moved every day'],
    price: 285,
    step: 2,
    heights: [
      1240, 1380, 1560, 1790, 1980, 2090, 2160, 2280, 2410, 2560, 2470, 2350, 2290, 2240, 2120,
      1900, 1680, 1490, 1330, 1240,
    ],
    stages: [
      { hut: 'Refugi de l’Estany', distance: 12 },
      { hut: 'La Pleta', distance: 14 },
      { hut: 'Home', distance: 12 },
    ],
  },
  {
    days: '5',
    name: 'The ridge',
    text: 'The one we would do first.',
    extras: ['Your bag moved every day', 'A room in Pla d’Avets'],
    isFirst: true,
    price: 470,
    step: 4,
    heights: [
      1240, 1560, 1980, 2160, 2410, 2600, 2380, 2450, 2280, 2110, 1950, 2230, 2480, 2240, 1980,
      1560, 1240,
    ],
    stages: [
      { hut: 'Refugi de l’Estany', distance: 12 },
      { hut: 'Coll Negre', distance: 16 },
      { hut: 'Pla d’Avets', distance: 12 },
      { hut: 'La Pleta', distance: 12 },
      { hut: 'Home', distance: 12 },
    ],
  },
  {
    days: '7',
    name: 'The whole way round',
    text: 'Every hut we look after, in one loop.',
    extras: ['Your bag moved, but not to Cim Blanc', 'A room in Pla d’Avets and La Pleta'],
    price: 640,
    step: 4,
    heights: [
      1240, 1560, 1980, 2160, 2410, 2600, 2380, 2450, 2280, 2110, 1950, 2190, 2510, 2700, 2420,
      2240, 2060, 2130, 2390, 2510, 2240, 1980, 1560, 1240,
    ],
    stages: [
      { hut: 'Refugi de l’Estany', distance: 12 },
      { hut: 'Coll Negre', distance: 16 },
      { hut: 'Pla d’Avets', distance: 12 },
      { hut: 'Cim Blanc', distance: 16 },
      { hut: 'Cabana del Riu', distance: 12 },
      { hut: 'La Pleta', distance: 12 },
      { hut: 'Home', distance: 12 },
    ],
  },
]

export function toDistance({ stages }: Walk) {
  return stages.reduce((total, { distance }) => total + distance, 0)
}

export function toClimb({ heights }: Walk) {
  return heights.reduce(
    (total, height, index) => total + Math.max(0, height - (heights[index - 1] ?? height)),
    0
  )
}
