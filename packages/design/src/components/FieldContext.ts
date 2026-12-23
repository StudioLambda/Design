'use client'

import { createContext, type ReactNode } from 'react'

/**
 * What a Field gives to the controls inside it. Internal: only the
 * controls of this library read it.
 */
export interface FieldContextValue {
  /**
   * The `id` of the label, or `undefined` when the field has none. For a
   * group, which a native label cannot name.
   */
  readonly labelId: string | undefined

  /**
   * Native attributes for the control. Spread them before the props of
   * the caller, so that those win.
   */
  readonly control: {
    readonly 'id': string
    readonly 'name': string | undefined
    readonly 'required': boolean | undefined
    readonly 'aria-describedby': string | undefined
    readonly 'aria-invalid': true | undefined
  }
}

/**
 * Connects a control with the Field around it. It is `null` outside a
 * Field, where a control keeps only its own props.
 */
export const FieldContext = createContext<FieldContextValue | null>(null)

/**
 * The errors of the Form around, by the name of the field. A Field reads
 * its own from here.
 */
export const FormErrorsContext = createContext<Readonly<Record<string, ReactNode>>>({})
