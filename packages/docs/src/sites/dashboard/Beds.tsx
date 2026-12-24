import { Button, Progress, Section, Stack, Text } from '@studiolambda/design'
import { huts } from './data'

export function Beds() {
  return (
    <Section
      titleSize="body"
      title="Beds tonight"
      actions={
        <Button size="small" href="#huts">
          See the huts
        </Button>
      }>
      <Stack as="ul" gap="large">
        {huts.map(({ name, beds, taken }) => (
          <li key={name}>
            <Stack gap="small">
              <Stack direction="row" justify="between">
                <Text size="small">{name}</Text>
                <Text size="small" tone="soft">
                  {taken === beds ? 'Full' : `${beds - taken} free`}
                </Text>
              </Stack>
              <Progress label={`Beds taken in ${name}`} value={taken / beds} />
            </Stack>
          </li>
        ))}
      </Stack>
    </Section>
  )
}
