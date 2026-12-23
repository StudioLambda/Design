'use client'

import { Box, Combobox, Field } from '@studiolambda/design'

const packages = ['react', 'react-dom', 'react-router', 'motion', 'vite', 'vitest', 'typescript']

function search(query: string) {
  const found = packages.filter((name) => name.includes(query.toLowerCase()))

  return new Promise<{ value: string; label: string }[]>(function (resolve) {
    setTimeout(() => resolve(found.map((name) => ({ value: name, label: name }))), 800)
  })
}

export function ComboboxSearch() {
  return (
    <Box size="small">
      <Field label="Package" hint="Each answer takes 800 ms" name="package">
        <Combobox searchAction={search} />
      </Field>
    </Box>
  )
}
