import { describe, it } from 'vitest'
import { act } from 'react'
import { Table } from 'design:components/Table'
import { TableAction } from 'design:components/TableAction'
import { TableRows } from 'design:components/TableRows'
import { TableSelect } from 'design:components/TableSelect'
import { TableSort } from 'design:components/TableSort'
import { mount } from 'design:test-helpers'

const rows = ['b', 'a', 'c'].map((id) => ({
  id,
  cells: (
    <>
      <TableSelect label={id} />
      <th scope="row">{id}</th>
    </>
  ),
  sortValues: { name: id },
}))

function getOrder(container: HTMLElement) {
  return [...container.querySelectorAll('tbody th')].map((cell) => cell.textContent)
}

function press(element: Element | null | undefined) {
  act(function () {
    ;(element as HTMLElement).click()
  })
}

describe('Table', function () {
  it('sorts its rows, and turns them around', function ({ expect, onTestFinished }) {
    const container = mount(
      <Table caption="Letters" rows={rows}>
        <thead>
          <tr>
            <TableSort by="name">Name</TableSort>
          </tr>
        </thead>
        <TableRows />
      </Table>,
      { onTestFinished }
    )
    const header = container.querySelector('thead th')

    expect(getOrder(container)).toEqual(['b', 'a', 'c'])

    press(header?.querySelector('button'))
    expect(getOrder(container)).toEqual(['a', 'b', 'c'])
    expect(header?.getAttribute('aria-sort')).toBe('ascending')

    press(header?.querySelector('button'))
    expect(getOrder(container)).toEqual(['c', 'b', 'a'])
    expect(header?.getAttribute('aria-sort')).toBe('descending')
  })

  it('runs one action on the selection, which stays until it is done', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const calls: (readonly string[])[] = []

    function archive(ids: readonly string[]) {
      calls.push(ids)

      return promise
    }

    const container = mount(
      <Table
        caption="Letters"
        rows={rows}
        bar={
          <>
            <TableAction action={archive}>Archive</TableAction>
            <TableAction action={archive}>Delete</TableAction>
          </>
        }>
        <thead>
          <tr>
            <TableSelect label="Select all" />
          </tr>
        </thead>
        <TableRows />
      </Table>,
      { onTestFinished }
    )
    const [all, first] = container.querySelectorAll('input')

    press(all)
    press(first)
    expect(all?.checked).toBe(false)

    const [archiveButton, deleteButton] = [...container.querySelectorAll('button')]

    press(archiveButton)
    press(deleteButton)
    press(first)

    expect(calls).toEqual([['a', 'c']])
    expect(archiveButton?.getAttribute('aria-busy')).toBe('true')
    expect(first?.checked).toBe(false)

    await act(async function () {
      resolve()
      await promise
    })

    expect([...container.querySelectorAll('input')].some((input) => input.checked)).toBe(false)
    expect(document.activeElement).toBe(all)
  })
})
