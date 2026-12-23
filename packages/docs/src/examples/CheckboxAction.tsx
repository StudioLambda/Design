'use client'

import { Checkbox } from '@studiolambda/design'

function save() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1000)
  })
}

export function CheckboxAction() {
  return (
    <div>
      <Checkbox defaultChecked action={save}>
        Book the train
      </Checkbox>
      <Checkbox action={save}>Water the plants</Checkbox>
    </div>
  )
}
