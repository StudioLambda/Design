import { type ButtonProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Button.
 */
export function ButtonPage() {
  return (
    <>
      <Example name="ButtonVariants" title="Variants">
        Use one solid button in each view, for the main action. Bare has no fill until it is
        hovered, so it suits the action that matters least.
      </Example>
      <Example name="ButtonSize" title="Sizes">
        Use <code>small</code> beside the title of a card or in a row, where the area to press stays
        at 44px, and <code>large</code> for the main step of a landing page.
      </Example>
      <Example name="ButtonAction" title="With an action">
        The spinner shows at once, with no change of size. Until the promise settles, the button
        keeps focus and ignores further presses.
      </Example>
      <Example name="ButtonFailure" title="When the action fails">
        A rejected action reaches the nearest ErrorBoundary, which shows its fallback in place of
        the button. Say what happened there. A button with <code>retry</code> brings the first one
        back.
      </Example>
      <Example name="ButtonSubmit" title="Sending a form">
        With the type submit it stays busy while the action of the form around it runs, and the
        Enter key cannot send the form twice.
      </Example>
      <Example name="ButtonIcon" title="Only an icon">
        Pass the icon apart, with a label for screen readers. The button is then square, and bare
        unless you say otherwise. The label names the action and not the icon: “Add photo”, never
        “Plus”.
      </Example>
      <Example name="ButtonWithIcon" title="An icon and a label">
        Put the icon beside the label. The space between them is built in. Hide the icon from screen
        readers, since the label already names the button.
      </Example>
      <Example name="ButtonLink" title="Going somewhere">
        With an <code>href</code> it is a native link. Use it for the main step of a page, and Link
        for the others.
      </Example>
      <Example name="ButtonDisabled" title="Disabled">
        Say nearby why it is not available. A disabled button cannot take focus, so it cannot
        explain itself.
      </Example>
      <PropList<ButtonProps, 'button'>
        element="button"
        items={{
          variant: {
            type: "'solid' | 'soft' | 'bare' | 'danger'",
            initial: "'soft', and 'bare' with an icon",
            text: 'Visual weight, from the strongest to the quietest. Use danger for what cannot be undone.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for the title of a card or a row, and can still be pressed over 44px. Medium is 44px and large 52px.',
          },
          href: {
            type: 'string',
            initial: 'none',
            text: 'Where it goes. It is then a native link, which cannot be disabled or have an action.',
          },
          action: {
            type: '() => Promise<void>',
            initial: 'none',
            text: 'Runs in a transition when pressed. Until it settles, the button keeps focus and ignores further presses. It can be a Server Function.',
          },
          icon: {
            type: 'ReactNode',
            initial: 'none',
            text: 'The icon, in place of children. Draw it in currentColor so that it follows the variant.',
          },
          label: {
            type: 'string',
            initial: 'none, and required with an icon',
            text: 'Name of a button with an icon, for screen readers. It is not shown.',
          },
          command: {
            type: "'show-modal' | 'close' | 'request-close'",
            initial: 'none',
            text: 'What to do to the dialog named by commandFor. It needs no JavaScript. With an action, it waits until that is done.',
          },
          commandFor: {
            type: 'string',
            initial: 'none',
            text: 'The id of the dialog that command acts on.',
          },
          retry: {
            type: 'boolean',
            initial: 'false',
            text: 'Makes the ErrorBoundary around it render its content again. Only for a button in its fallback.',
          },
        }}
      />
    </>
  )
}
