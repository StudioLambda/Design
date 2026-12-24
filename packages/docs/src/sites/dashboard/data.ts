export interface Hut {
  readonly id: string
  readonly name: string
  readonly beds: number
  readonly taken: number
  readonly dinner: string
  readonly diets?: string
}

export const huts: readonly Hut[] = [
  {
    id: 'estany',
    name: 'Refugi de l’Estany',
    beds: 48,
    taken: 44,
    dinner: 'Lentils and sausage',
    diets: '3 vegetarian',
  },
  {
    id: 'coll-negre',
    name: 'Coll Negre',
    beds: 36,
    taken: 36,
    dinner: 'Mushroom rice',
    diets: '1 vegan',
  },
  {
    id: 'pla-avets',
    name: 'Pla d’Avets',
    beds: 52,
    taken: 31,
    dinner: 'Beef stew',
    diets: '2 vegetarian',
  },
  { id: 'cim-blanc', name: 'Cim Blanc', beds: 28, taken: 19, dinner: 'Onion soup and trout' },
  {
    id: 'cabana-riu',
    name: 'Cabana del Riu',
    beds: 24,
    taken: 24,
    dinner: 'Chickpeas with spinach',
  },
  {
    id: 'la-pleta',
    name: 'La Pleta',
    beds: 40,
    taken: 28,
    dinner: 'Lamb and potatoes',
    diets: '1 without gluten',
  },
]

export const beds = huts.reduce((total, hut) => total + hut.beds, 0)
export const taken = huts.reduce((total, hut) => total + hut.taken, 0)

export interface Period {
  readonly value: string
  readonly label: string
  readonly name: string
  readonly before: string
  readonly nights: number
  readonly labels: readonly string[]
  readonly booked: readonly number[]
  readonly bookedBefore: readonly number[]
}

export const periods: readonly Period[] = [
  {
    value: 'week',
    label: 'Week',
    name: 'This week',
    before: 'Same week last year',
    nights: 7,
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    booked: [148, 156, 171, 182, 214, 226, 197],
    bookedBefore: [139, 150, 158, 160, 196, 219, 171],
  },
  {
    value: 'month',
    label: 'Month',
    name: 'These five weeks',
    before: 'Same weeks last year',
    nights: 35,
    labels: ['31 May', '7 Jun', '14 Jun', '21 Jun', '28 Jun'],
    booked: [604, 981, 1294, 1362, 1410],
    bookedBefore: [588, 902, 1193, 1240, 1305],
  },
  {
    value: 'season',
    label: 'Season',
    name: 'This season',
    before: 'Last season',
    nights: 122,
    labels: ['June', 'July', 'August', 'September'],
    booked: [5030, 6480, 6610, 3920],
    bookedBefore: [4610, 6120, 6390, 3450],
  },
]

export interface Arrival {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly hut: string
  readonly people: number
  readonly due: string
  readonly note?: string
  readonly isLate?: boolean
  readonly isHere?: boolean
}

export const arrivals: readonly Arrival[] = [
  {
    id: '2041',
    name: 'Ingrid Halvorsen',
    email: 'ingrid@example.com',
    hut: 'Refugi de l’Estany',
    people: 2,
    due: '15:30',
    isHere: true,
  },
  {
    id: '2043',
    name: 'Tomàs Riera',
    email: 'tomas@example.com',
    hut: 'La Pleta',
    people: 4,
    due: '16:00',
    note: 'One of them does not eat gluten.',
    isLate: true,
  },
  {
    id: '2044',
    name: 'Aiko Mori',
    email: 'aiko@example.com',
    hut: 'Coll Negre',
    people: 1,
    due: '16:15',
    note: 'Walks alone. Wants a call if she is not there by 18:00.',
    isLate: true,
  },
  {
    id: '2046',
    name: 'Paul Dekker',
    email: 'paul@example.com',
    hut: 'Refugi de l’Estany',
    people: 6,
    due: '17:00',
  },
  {
    id: '2047',
    name: 'Laia Bosch',
    email: 'laia@example.com',
    hut: 'Pla d’Avets',
    people: 3,
    due: '17:00',
    note: 'Has booked a room for the three of them.',
  },
  {
    id: '2050',
    name: 'Sam Whitlock',
    email: 'sam@example.com',
    hut: 'La Pleta',
    people: 2,
    due: '17:30',
    note: 'Comes with a dog.',
  },
  {
    id: '2052',
    name: 'Nora Lindqvist',
    email: 'nora@example.com',
    hut: 'Cabana del Riu',
    people: 5,
    due: '18:00',
  },
  {
    id: '2053',
    name: 'Rémi Laurent',
    email: 'remi@example.com',
    hut: 'Coll Negre',
    people: 2,
    due: '18:30',
  },
]

export interface Note {
  readonly author: string
  readonly text: string
  readonly time: string
}

export const notes: readonly Note[] = [
  { author: 'Marc Vila', text: 'The stove at Cim Blanc works again.', time: '16:20' },
  { author: 'Joana Serra', text: 'A tree is down on the path by the river.', time: '13:05' },
  { author: 'Pere Soler', text: '38 bags are up at La Pleta.', time: '09:15' },
]

export interface Keeper {
  readonly name: string
  readonly role: string
  readonly hut: string
  readonly until: string
}

export const crew: readonly Keeper[] = [
  { name: 'Joana Serra', role: 'Keeper', hut: 'Refugi de l’Estany', until: 'Sunday' },
  { name: 'Oriol Mas', role: 'Cook', hut: 'Refugi de l’Estany', until: 'Friday' },
  { name: 'Berta Pons', role: 'Keeper', hut: 'Coll Negre', until: 'Sunday' },
  { name: 'Jan Kowalski', role: 'Keeper', hut: 'Pla d’Avets', until: 'Tuesday' },
  { name: 'Clara Font', role: 'Cook', hut: 'Pla d’Avets', until: 'Sunday' },
  { name: 'Marc Vila', role: 'Keeper', hut: 'Cim Blanc', until: 'Saturday' },
  { name: 'Aina Roca', role: 'Keeper', hut: 'Cabana del Riu', until: 'Sunday' },
  { name: 'Pere Soler', role: 'Keeper', hut: 'La Pleta', until: 'Monday' },
]

export interface Repair {
  readonly id: string
  readonly title: string
  readonly hut: string
  readonly since: string
}

export const repairs: readonly Repair[] = [
  { id: 'tap', title: 'The tap outside drips', hut: 'Refugi de l’Estany', since: 'Tuesday' },
  { id: 'panel', title: 'A solar panel is loose', hut: 'Coll Negre', since: 'Monday' },
  { id: 'window', title: 'A window does not close', hut: 'Pla d’Avets', since: 'Sunday' },
  { id: 'path', title: 'A tree is down on the path', hut: 'Cabana del Riu', since: 'today' },
]
