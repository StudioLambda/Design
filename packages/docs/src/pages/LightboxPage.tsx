import { type LightboxProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Lightbox.
 */
export function LightboxPage() {
  return (
    <>
      <Example name="LightboxControlled" title="Opening it from elsewhere">
        Pass the open picture as value, counted from 0, and change it in onChange. In the same way
        an app can keep it in the address, so that a picture has a link and the back button closes
        it.
      </Example>
      <PropList<LightboxProps, 'div'>
        element="div"
        items={{
          children: {
            type: 'ReactNode',
            text: 'The pictures, in any layout. Each is a link to the large file with an Image of the small one in it.',
          },
          value: {
            type: 'number | null',
            initial: 'the one it keeps',
            text: 'The open picture, when you keep it. It counts from 0, and null is none.',
          },
          defaultValue: {
            type: 'number | null',
            initial: 'null',
            text: 'The picture that is open at first.',
          },
          onChange: {
            type: '(value: number | null) => void',
            initial: 'nothing',
            text: 'Called when a picture opens, when the visitor goes to another one, and with null when it closes.',
          },
          label: {
            type: 'string',
            initial: "'Pictures'",
            text: 'Name of the full view for screen readers.',
          },
          previousLabel: {
            type: 'string',
            initial: "'Previous'",
            text: 'Name of the button that goes back.',
          },
          nextLabel: {
            type: 'string',
            initial: "'Next'",
            text: 'Name of the button that goes on.',
          },
          closeLabel: {
            type: 'string',
            initial: "'Close'",
            text: 'Name of the button that closes it.',
          },
        }}
      />
    </>
  )
}
