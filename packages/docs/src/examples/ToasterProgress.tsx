'use client'

import { Button, toast, Toaster } from '@studiolambda/design'

function upload() {
  const id = toast('Uploading photo', { status: 'loading', progress: 0 })
  let progress = 0

  const timer = setInterval(function () {
    progress += 0.1

    if (progress < 1) {
      toast.update(id, { progress })

      return
    }

    clearInterval(timer)
    toast.update(id, { status: 'success', title: 'Photo uploaded' })
  }, 250)
}

export function ToasterProgress() {
  return (
    <div>
      <Button onClick={upload}>Upload</Button>
      <Toaster />
    </div>
  )
}
