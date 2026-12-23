'use client'

import {
  Fragment,
  useEffect,
  useEffectEvent,
  useRef,
  type ComponentProps,
  type FragmentInstance,
  type ReactNode,
} from 'react'
import { FormErrorsContext } from 'design:components/FieldContext'

/**
 * Finds what can take focus in the first invalid field. A group is
 * invalid as a whole, so its first radio stands for it.
 */
const invalidControl =
  '[aria-invalid="true"]:not(fieldset), fieldset[aria-invalid="true"] input:not(:disabled)'

/**
 * Errors of a form that has none, so that the context keeps one value.
 */
const noErrors: Readonly<Record<string, ReactNode>> = {}

/**
 * Props for the Form component, extending the native form attributes,
 * including `ref`. The `action` can be a function that receives the
 * `FormData`, a Server Function, or the one from `useActionState`.
 *
 * @example
 * const props: FormProps = { action: save, errors: { email: 'Enter your email' } }
 * const view = <Form {...props} />
 */
export interface FormProps extends ComponentProps<'form'> {
  /**
   * What the last submit got wrong, by the `name` of the Field that shows
   * it. A submit failed when this holds at least one message. For a
   * failure that belongs to no field, use a name that none has, and show
   * the message yourself. Defaults to no errors.
   *
   * @example
   * const [errors, action] = useActionState(signUp, {})
   * const view = <Form action={action} errors={errors} />
   */
  readonly errors?: Readonly<Record<string, ReactNode>>
}

/**
 * Renders a native form that shows the errors of its action in the
 * matching Field components. After a failed submit it keeps what the
 * person typed and moves focus to the first invalid control. After one
 * that works, React resets the fields. Put a Button with `type="submit"` inside.
 *
 * The action goes to the native form as it is. So with a Server Function
 * the form also works before JavaScript loads. The page then renders
 * again, so return the values with the errors, and pass them as
 * `defaultValue`.
 *
 * @param props - Native form attributes and the errors.
 *
 * @example
 * const [errors, action] = useActionState(signUp, {})
 * const view = (
 *   <Form action={action} errors={errors}>
 *     <Field label="Email" name="email">
 *       <Input type="email" />
 *     </Field>
 *     <Button type="submit">Sign up</Button>
 *   </Form>
 * )
 */
export function Form({ errors = noErrors, ...props }: FormProps) {
  const fragment = useRef<FragmentInstance>(null)
  // Starts as true, for a form sent before hydration: React runs its
  // action afterwards, without a submit event.
  const isActionReset = useRef(true)

  const onReset = useEffectEvent(function (event: Event) {
    const form = event.currentTarget as HTMLFormElement
    const hasFailed = isActionReset.current && Object.values(errors).some(Boolean)

    // The next reset is one that the person asks for, unless they submit again.
    isActionReset.current = false

    if (!hasFailed) {
      return
    }

    event.preventDefault()

    // React is still updating the page, and puts focus back when it ends.
    queueMicrotask(function () {
      form.querySelector<HTMLElement>(invalidControl)?.focus()
    })
  })

  // React resets the form once the action settles, together with the new
  // errors. It ignores its own event handlers meanwhile, so `onReset` as a
  // prop would not run.
  useEffect(function () {
    const instance = fragment.current

    function onSubmit() {
      isActionReset.current = true
    }

    const listener = (event: Event) => onReset(event)

    instance?.addEventListener('submit', onSubmit)
    instance?.addEventListener('reset', listener)

    return function () {
      instance?.removeEventListener('submit', onSubmit)
      instance?.removeEventListener('reset', listener)
    }
  }, [])

  return (
    <FormErrorsContext value={errors}>
      <Fragment ref={fragment}>
        <form {...props} />
      </Fragment>
    </FormErrorsContext>
  )
}
