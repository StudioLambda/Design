import { type IconButtonProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of IconButton.
 */
export function IconButtonPage() {
  return (
    <>
      <Example name="IconButtonVariants" title="Variants">
        It is bare unless you say otherwise. The label is the same in all three, because it names
        the action and not the icon: “Add photo”, never “Plus”.
      </Example>
      <PropList<IconButtonProps, 'button'>
        element="button"
        items={{
          label: {
            type: 'string',
            text: 'Name for screen readers, which is not shown. Name the action, not the icon.',
          },
          icon: {
            type: 'ReactNode',
            text: 'The icon, centred at its own size. Draw it in currentColor so that it follows the variant.',
          },
          variant: {
            type: "'solid' | 'soft' | 'bare' | 'danger'",
            initial: "'bare'",
            text: 'Visual weight, as in Button. A bare one has no fill until it is hovered.',
          },
          command: {
            type: "'show-modal' | 'close' | 'request-close' | `--${string}`",
            initial: 'none',
            text: 'What to do to the element named by commandFor, such as opening a dialog. It needs no JavaScript.',
          },
          commandFor: {
            type: 'string',
            initial: 'none',
            text: 'The id of the element that command acts on.',
          },
        }}
      />
    </>
  )
}
