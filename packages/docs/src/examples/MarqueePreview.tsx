import { Marquee, Text } from '@studiolambda/design'

const towns = ['Lisbon', 'Porto', 'Faro', 'Braga', 'Coimbra', 'Aveiro', 'Sintra', 'Setúbal']

export function MarqueePreview() {
  return (
    <Marquee>
      {towns.map((town) => (
        <li key={town}>
          <Text as="span">{town}</Text>
        </li>
      ))}
    </Marquee>
  )
}
