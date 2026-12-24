import { type CSSProperties } from 'react'

/**
 * A step of the space tokens, from `tiny` between lines that belong
 * together to `section` between the sections of a page. It is what
 * `gap` and `padding` accept.
 *
 * @example
 * const space: Space = 'medium'
 */
export type Space = 'tiny' | 'small' | 'medium' | 'large' | 'huge' | 'section'

/**
 * One value for every width, or one for each amount of available room.
 * `medium` counts from 32rem and `wide` from 56rem. A width that is left
 * out keeps the value of the one before it.
 *
 * The room is that of the nearest container around the component:
 * AppShell, Container, GridItem, the body of a Dialog and the stage of a
 * Tile are containers.
 * Without one it is the window. The component never measures itself,
 * because an element cannot ask for its own width in CSS.
 *
 * @example
 * const columns: Responsive<number> = { base: 1, medium: 2, wide: 3 }
 */
export type Responsive<Value extends string | number> =
  | Value
  | {
      readonly base: Value
      readonly medium?: Value
      readonly wide?: Value
    }

/**
 * Turns a responsive prop into custom properties, for an element that
 * also has the class of `Responsive.module.css`. That stylesheet picks
 * the one that applies, so nothing runs in the browser and the server
 * sends the final HTML.
 *
 * A single value is set as the final `--_name`, which wins over the
 * stylesheet. An object always sets all three widths, so none is
 * inherited from another component around it.
 *
 * @param name - Name of the property, one of those in the stylesheet.
 * @param value - The prop, as the caller passed it.
 * @param toCss - Turns one value into CSS.
 * @returns The custom properties, to spread into `style`.
 *
 * @example
 * const style = toVariables('gap', { base: 'small', wide: 'large' }, toSpace)
 */
export function toVariables<Value extends string | number>(
  name: 'align' | 'columns' | 'flow' | 'gap' | 'padding' | 'ratio' | 'row-span' | 'span',
  value: Responsive<Value>,
  toCss: (value: Value) => string
) {
  if (typeof value !== 'object') {
    return { [`--_${name}`]: toCss(value) } as CSSProperties
  }

  const { base, medium = base, wide = medium } = value

  return {
    [`--_${name}-base`]: toCss(base),
    [`--_${name}-medium`]: toCss(medium),
    [`--_${name}-wide`]: toCss(wide),
  } as CSSProperties
}

/**
 * Refers to a step of the space tokens in CSS.
 *
 * @param space - Name of the step.
 * @returns The token, as a CSS value.
 *
 * @example
 * toSpace('small') // 'var(--λ-space-small)'
 */
export function toSpace(space: Space) {
  return `var(--λ-space-${space})`
}
