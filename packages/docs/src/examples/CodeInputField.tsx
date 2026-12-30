import { Box, Button, CodeInput, Field, Stack } from '@studiolambda/design'

export function CodeInputField() {
  return (
    <Box as="section" size="small">
      <form>
        <Stack>
          <Field label="Code" name="code" hint="Your authenticator app shows it." required>
            <CodeInput />
          </Field>
          <Button type="submit" variant="solid">
            Continue
          </Button>
        </Stack>
      </form>
    </Box>
  )
}
