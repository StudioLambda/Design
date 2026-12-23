import { Marquee, Stack, Text } from '@studiolambda/design'

const shops = [
  {
    name: 'Halvorsen Cycles',
    mark: 'M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3Zm0 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
  },
  { name: 'Ostra Radio', mark: 'M2 14 9 3l7 11H2Zm5-3h4L9 8l-2 3Z' },
  { name: 'Pell & Vance', mark: 'M2 3h6v12H2V3Zm8 0h6v5h-6V3Zm0 7h6v5h-6v-5Z' },
  { name: 'Nordgren Sound', mark: 'M3 7h2v4H3V7Zm4-4h2v12H7V3Zm4 3h2v6h-2V6Zm4 2h2v2h-2V8Z' },
  { name: 'Tamsin Strings', mark: 'M9 2 16 9l-7 7-7-7 7-7Zm0 4L6 9l3 3 3-3-3-3Z' },
  { name: 'Kiln Street', mark: 'M3 15V9a6 6 0 0 1 12 0v6h-4V9a2 2 0 0 0-4 0v6H3Z' },
]

export function Logos() {
  return (
    <Stack gap="medium">
      <Stack align="center">
        <Text size="small" tone="soft">
          On the counter at
        </Text>
      </Stack>
      <Marquee>
        {shops.map(({ name, mark }) => (
          <li key={name}>
            <Stack direction="row" gap="small" wrap={false}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 18 18"
                fill="currentColor"
                aria-hidden="true">
                <path fillRule="evenodd" d={mark} />
              </svg>
              <Text as="span">{name}</Text>
            </Stack>
          </li>
        ))}
      </Marquee>
    </Stack>
  )
}
