'use client'

import { useState } from 'react'
import { AppShell, toast, Toaster } from '@studiolambda/design'
import { ArrivalDetails } from './ArrivalDetails'
import { Arrivals } from './Arrivals'
import { Crew } from './Crew'
import { type Arrival, arrivals as initialArrivals, huts, repairs as initialRepairs } from './data'
import { Dinners } from './Dinners'
import { HutDetails } from './HutDetails'
import { Huts } from './Huts'
import { HutsNavigation } from './HutsNavigation'
import { Navigation } from './Navigation'
import { NewBooking } from './NewBooking'
import { Repairs } from './Repairs'
import { Today } from './Today'
import { useView } from './useView'

// Stands in for a request.
function save() {
  return new Promise<void>((resolve) => setTimeout(resolve, 900))
}

export function Dashboard() {
  const view = useView()
  const [arrivals, setArrivals] = useState(initialArrivals)
  const [repairs, setRepairs] = useState(initialRepairs)
  const [openId, setOpenId] = useState<string>()
  const hut = huts.find(({ id }) => view === `huts/${id}`)
  const late = arrivals.filter(({ isLate, isHere }) => isLate && !isHere)

  async function add(arrival: Omit<Arrival, 'id'>) {
    await save()
    setArrivals((current) => [...current, { ...arrival, id: String(2054 + current.length) }])
    toast(`${arrival.name} is booked`, { status: 'success', description: arrival.hut })
  }

  async function checkIn(ids: readonly string[]) {
    await save()
    setArrivals((current) =>
      current.map((arrival) => (ids.includes(arrival.id) ? { ...arrival, isHere: true } : arrival))
    )
    toast(ids.length === 1 ? 'Checked in' : `${ids.length} bookings checked in`, {
      status: 'success',
    })
  }

  async function finish(id: string) {
    await save()
    setRepairs((current) => current.filter((repair) => repair.id !== id))
    toast('Repair done', { status: 'success' })
  }

  return (
    <AppShell
      width="app"
      surface="floor"
      gap="huge"
      navbar={<Navigation view={view} late={late.length} />}
      sidebar={view.startsWith('huts') && <HutsNavigation view={view} />}>
      {view === 'today' && <Today arrivals={arrivals} onOpen={setOpenId} />}
      {view === 'arrivals' && <Arrivals arrivals={arrivals} checkIn={checkIn} onOpen={setOpenId} />}
      {view === 'huts' && <Huts arrivals={arrivals} />}
      {view === 'huts/dinners' && <Dinners />}
      {view === 'huts/crew' && <Crew />}
      {view === 'huts/repairs' && <Repairs repairs={repairs} finish={finish} />}
      {hut !== undefined && (
        <HutDetails
          hut={hut}
          arrivals={arrivals}
          repairs={repairs}
          finish={finish}
          onOpen={setOpenId}
        />
      )}
      <NewBooking id="new-booking" addAction={add} />
      <ArrivalDetails
        id="arrival"
        arrival={arrivals.find(({ id }) => id === openId)}
        checkIn={checkIn}
      />
      <Toaster />
    </AppShell>
  )
}
