import { type ComponentProps, type JSX } from 'react'
import { Heading, Stack, Text } from '@studiolambda/design'
import styles from './PropList.module.css'

/**
 * Explains one prop.
 */
export interface PropDescription {
  /**
   * Accepted values, as written in TypeScript.
   */
  readonly type: string

  /**
   * What the prop does.
   */
  readonly text: string

  /**
   * Value used when the prop is left out, as a quoted literal or in
   * words. Without one, the prop is required.
   */
  readonly initial?: string
}

/**
 * Names of the props that the component adds to those of its element.
 */
type OwnName<Props, Inherited extends keyof JSX.IntrinsicElements> = string &
  ([Inherited] extends [never]
    ? keyof Props
    : Exclude<keyof Props, keyof ComponentProps<Inherited>>)

/**
 * Props for the PropList component. `Props` are those of the component
 * on display, and `Inherited` is the element whose attributes it extends.
 */
export interface PropListProps<Props, Inherited extends keyof JSX.IntrinsicElements> {
  /**
   * A description for each prop that the element does not have. Leaving
   * one out is a type error, so the list cannot fall behind. A native
   * one that works differently here may be added.
   */
  readonly items: Readonly<Record<OwnName<Props, Inherited>, PropDescription>> &
    Readonly<Partial<Record<keyof Props & string, PropDescription>>>

  /**
   * The element whose attributes are accepted too, if there is one.
   */
  readonly element?: Inherited

  /**
   * Name of the part, on a page that lists the props of several.
   * Defaults to `Props`.
   */
  readonly title?: string
}

/**
 * Renders the props of a component.
 *
 * @param props - The descriptions and the element it extends.
 *
 * @example
 * const items = { variant: { type: "'solid' | 'soft'", initial: "'soft'", text: 'Visual weight.' } }
 * const view = <PropList<ButtonProps, 'button'> element="button" items={items} />
 */
export function PropList<Props, Inherited extends keyof JSX.IntrinsicElements = never>({
  items,
  element,
  title = 'Props',
}: PropListProps<Props, Inherited>) {
  return (
    <section>
      <Stack gap="large">
        <Stack gap="small">
          <Heading level={2}>{title}</Heading>
          {element !== undefined && (
            <Text tone="soft">
              It also takes every attribute of <code>{`<${element}>`}</code>, including{' '}
              <code>ref</code>.
            </Text>
          )}
        </Stack>
        <dl className={styles.list}>
          {Object.entries<PropDescription>(items).map(([name, { type, text, initial }]) => (
            <div key={name} className={styles.item}>
              <dt>
                <code className={styles.name}>{name}</code>
              </dt>
              <dd className={styles.description}>
                <Text>{text}</Text>
                <Text size="small" tone="soft">
                  <code>{type}</code>
                </Text>
                <Text size="small" tone="soft">
                  {initial === undefined ? (
                    'Required'
                  ) : (
                    <>Defaults to {initial.startsWith(`'`) ? <code>{initial}</code> : initial}</>
                  )}
                </Text>
              </dd>
            </div>
          ))}
        </dl>
      </Stack>
    </section>
  )
}
