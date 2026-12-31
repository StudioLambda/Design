import { type CSSProperties, type ReactNode } from 'react'
import { Box, Grid, Heading, Stack, Text } from '@studiolambda/design'
import { getTokens, splitThemes } from 'docs:tokens'
import { PrimaryPicker } from 'docs:components/PrimaryPicker'
import styles from './FoundationPage.module.css'

/**
 * Props for the Section component.
 */
interface SectionProps {
  /**
   * Name of the section.
   */
  readonly title: string

  /**
   * The rule behind it, in a sentence or two.
   */
  readonly text: ReactNode

  /**
   * The tokens on display.
   */
  readonly children: ReactNode
}

/**
 * Renders one part of the foundation under its rule.
 */
function Section({ title, text, children }: SectionProps) {
  return (
    <section>
      <Stack gap="large">
        <Box size="reading">
          <Stack gap="small">
            <Heading level={2}>{title}</Heading>
            <Text tone="soft">{text}</Text>
          </Stack>
        </Box>
        {children}
      </Stack>
    </section>
  )
}

/**
 * Passes a token to the stylesheet, which reads it as `--token`.
 */
function toStyle(name: string) {
  return { '--token': `var(${name})` } as CSSProperties
}

/**
 * Renders the design tokens. Names, values and uses are read from the
 * stylesheet of the library, so they are always current.
 */
export function FoundationPage() {
  return (
    <Stack gap="section">
      <Stack gap="small">
        <Heading level={1}>Foundation</Heading>
        <Text tone="soft">The values that every component is made of.</Text>
      </Stack>

      <Section
        title="Color"
        text="One ink at different strengths. There is no accent unless an app sets one, so color belongs to the content. Each token holds both themes and follows the visitor.">
        <ul className={styles.colors}>
          {getTokens('color').map(function ({ name, value, use }) {
            const [light, dark] = splitThemes(value)

            return (
              <li key={name} className={styles.color}>
                <div className={styles.token}>
                  <code>{name}</code>
                  <Text size="small" tone="soft">
                    {use}
                  </Text>
                </div>
                <div className={styles.swatch} data-theme="light" style={toStyle(name)}>
                  <code>{light}</code>
                </div>
                <div className={styles.swatch} data-theme="dark" style={toStyle(name)}>
                  <code>{dark}</code>
                </div>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section
        title="Primary color"
        text="An app gives the main action and what is chosen the color of its brand with --λ-color-primary on :root. One color is enough: it turns darker in light, or lighter in dark, only as far as its text needs. Pick one, and this whole site takes it.">
        <PrimaryPicker />
      </Section>

      <Section
        title="Type"
        text="Quiet and tight. Weights are 400, 500 and 600. The package ships no typeface, so an app sets its own.">
        <Stack gap="large">
          <Specimen token="--λ-text-display">
            <Heading level={3} size="display">
              Black, white and opacity
            </Heading>
          </Specimen>
          <Specimen token="--λ-text-title">
            <Heading level={3} size="title">
              Black, white and opacity
            </Heading>
          </Specimen>
          <Specimen token="--λ-text-heading">
            <Heading level={3} size="heading">
              Black, white and opacity
            </Heading>
          </Specimen>
          <Specimen token="--λ-text-subhead">
            <Heading level={3} size="subhead">
              Black, white and opacity
            </Heading>
          </Specimen>
          <Specimen token="--λ-text-body">
            <Text>Black, white and opacity</Text>
          </Specimen>
          <Specimen token="--λ-text-small">
            <Text size="small">Black, white and opacity</Text>
          </Specimen>
          <Specimen token="--λ-text-caption">
            <Text size="caption">Black, white and opacity</Text>
          </Specimen>
        </Stack>
      </Section>

      <Section
        title="Space"
        text="Tight inside a group and generous between groups. Only the parent sets space, never the component itself.">
        <Stack as="ul">
          {getTokens('space').map(({ name, value, use }) => (
            <li key={name} className={styles.space} style={toStyle(name)}>
              <div className={styles.token}>
                <code>{name}</code>
                <Text size="small" tone="soft">
                  {use}
                </Text>
              </div>
              <div className={styles.length} />
              <code className={styles.value}>{value}</code>
            </li>
          ))}
        </Stack>
      </Section>

      <Section
        title="Padding"
        text="Every surface of one kind has the same room inside it, so titles beside each other line up.">
        <Stack as="ul">
          {getTokens('inset').map(({ name, value, use }) => (
            <li key={name} className={styles.space} style={toStyle(name)}>
              <div className={styles.token}>
                <code>{name}</code>
                <Text size="small" tone="soft">
                  {use}
                </Text>
              </div>
              <div className={styles.length} />
              <code className={styles.value}>{value}</code>
            </li>
          ))}
        </Stack>
      </Section>

      <Section
        title="Shape"
        text="Corners nest. The inner radius is the outer one minus the padding between them, so the two curves stay parallel.">
        <Grid as="ul" columns="small" gap="large">
          {getTokens('radius').map(({ name, value, use }) => (
            <li key={name} style={toStyle(name)}>
              <div className={styles.corner} />
              <div className={styles.token}>
                <code>{name}</code>
                <Text size="small" tone="soft">
                  {value}. {use}
                </Text>
              </div>
            </li>
          ))}
        </Grid>
      </Section>

      <Section
        title="Elevation"
        text="Three surfaces, and each is as light as the one below it, or lighter. People read on the page and work in a card, which is flat. Only what floats over something has a shadow. The same three shades work on all of them.">
        <Grid columns={{ base: 1, wide: 3 }} gap="large">
          <div className={styles.page}>
            <Level title="Page" text="What people read." />
          </div>
          <Box surface="card">
            <Level title="Card" text="What people work with." />
          </Box>
          <Box surface="float" padding="large">
            <Level title="Float" text="What covers something." />
          </Box>
        </Grid>
        <Text tone="soft">
          Glass is apart from them. It is for a bar with content that moves behind it, and for
          nothing else.
        </Text>
        <div className={styles.surface}>
          <div className={styles.photo} aria-hidden="true" />
          <div className={styles.glass}>
            <Heading level={3}>Glass</Heading>
            <Text tone="soft">Lets through what moves behind it.</Text>
          </div>
        </div>
        <Stack as="ul">
          {getTokens('blur').map(({ name, value, use }) => (
            <li key={name} className={styles.space} style={toStyle(name)}>
              <div className={styles.token}>
                <code>{name}</code>
                <Text size="small" tone="soft">
                  {use}
                </Text>
              </div>
              <div className={styles.blur} />
              <code className={styles.value}>{value}</code>
            </li>
          ))}
        </Stack>
      </Section>

      <Section
        title="Motion"
        text="Motion shows where something came from or went, then stops. Switch it to compare them.">
        <div className={styles.motion}>
          <label className={styles.play}>
            <input type="checkbox" className={styles.input} />
            Move
          </label>
          <Stack as="ul">
            {getTokens('motion').map(({ name, use }) => (
              <li key={name} className={styles.track} style={toStyle(name)}>
                <div className={styles.token}>
                  <code>{name}</code>
                  <Text size="small" tone="soft">
                    {use}
                  </Text>
                </div>
                <div className={styles.rail}>
                  <div className={styles.runner} />
                </div>
              </li>
            ))}
          </Stack>
        </div>
      </Section>
    </Stack>
  )
}

/**
 * Props for the Level component.
 */
interface LevelProps {
  /**
   * Name of the surface.
   */
  readonly title: string

  /**
   * What the surface is for.
   */
  readonly text: string
}

/**
 * Renders the name of a surface and the shades that a control has on it.
 */
function Level({ title, text }: LevelProps) {
  return (
    <Stack gap="medium">
      <div>
        <Heading level={3}>{title}</Heading>
        <Text tone="soft">{text}</Text>
      </div>
      <Stack gap="tiny">
        {['hover', 'fill', 'active'].map((shade) => (
          <div key={shade} className={styles.shade} style={toStyle(`--λ-color-${shade}`)}>
            {shade}
          </div>
        ))}
      </Stack>
    </Stack>
  )
}

/**
 * Props for the Specimen component.
 */
interface SpecimenProps {
  /**
   * Name of the size token.
   */
  readonly token: string

  /**
   * Text set in that size.
   */
  readonly children: ReactNode
}

/**
 * Renders a line of text above the token that sizes it.
 */
function Specimen({ token, children }: SpecimenProps) {
  const { value, use } = getTokens('text').find(({ name }) => name === token) ?? {}

  return (
    <div className={styles.specimen}>
      <div className={styles.token}>
        <code>{token}</code>
        <Text size="small" tone="soft">
          {use} {value}
        </Text>
      </div>
      {children}
    </div>
  )
}
