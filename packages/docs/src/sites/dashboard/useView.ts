'use client'

import { useSyncExternalStore } from 'react'
import { huts } from './data'

const views = [
  'today',
  'arrivals',
  'huts',
  'huts/dinners',
  'huts/crew',
  'huts/repairs',
  ...huts.map(({ id }) => `huts/${id}`),
]

function subscribe(onChange: () => void) {
  function onHashChange() {
    window.scrollTo(0, 0)
    onChange()
  }

  window.addEventListener('hashchange', onHashChange)

  return () => window.removeEventListener('hashchange', onHashChange)
}

function getView() {
  return views.find((view) => `#${view}` === window.location.hash) ?? 'today'
}

// The view is in the address, so that the browser can go back. An app has its router for this.
export function useView() {
  return useSyncExternalStore(subscribe, getView, () => 'today')
}
