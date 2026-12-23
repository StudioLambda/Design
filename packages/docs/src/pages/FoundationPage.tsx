import { type CSSProperties, type ReactNode } from 'react'
import { Box, Grid, Heading, Stack, Text } from '@studiolambda/design'
import { getTokens, splitThemes } from 'docs:tokens'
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
            <Text>{text}</Text>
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
        text="One ink at different strengths. There is no accent, so color belongs to the content. Each token holds both themes and follows the visitor.">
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
        text="Two raised surfaces. A panel is opaque and holds content. Glass floats above content that moves behind it, and is for nothing else.">
        <Grid columns={{ base: 1, medium: 2 }} gap="large">
          <div className={styles.surface}>
            <Box surface="panel">
              <Heading level={3}>Panel</Heading>
              <Text tone="soft">Holds content.</Text>
            </Box>
          </div>
          <div className={styles.surface}>
            <div className={styles.photo} aria-hidden="true" />
            <div className={styles.glass}>
              <Heading level={3}>Glass</Heading>
              <Text>Floats above it.</Text>
            </div>
          </div>
        </Grid>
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
