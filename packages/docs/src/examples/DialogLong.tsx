import { useId } from 'react'
import { Button, Dialog, Stack, Text } from '@studiolambda/design'

const sections = ['Scope', 'Accounts', 'Content', 'Payments', 'Privacy', 'Changes', 'Contact']

export function DialogLong() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Read the terms
      </Button>
      <Dialog
        id={id}
        title="Terms"
        actions={
          <Button variant="solid" command="close" commandFor={id}>
            Done
          </Button>
        }>
        <Stack gap="large">
          {sections.map((section) => (
            <Text key={section}>
              {section}. This part stands in for a longer text, so that the dialog has something to
              scroll while its title and its button stay where they are.
            </Text>
          ))}
        </Stack>
      </Dialog>
    </>
  )
}
