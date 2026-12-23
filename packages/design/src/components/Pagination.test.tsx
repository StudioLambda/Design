import { describe, it } from 'vitest'
import { getPageSlots, Pagination } from 'design:components/Pagination'
import { mount } from 'design:test-helpers'

describe('getPageSlots', function () {
  it('shows every page when they all fit', function ({ expect }) {
    expect(getPageSlots(1, 1)).toEqual([1])
    expect(getPageSlots(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('leaves a gap only where pages are missing', function ({ expect }) {
    expect(getPageSlots(4, 12)).toEqual([1, 2, 3, 4, 5, null, 12])
    expect(getPageSlots(5, 12)).toEqual([1, null, 4, 5, 6, null, 12])
    expect(getPageSlots(8, 12)).toEqual([1, null, 7, 8, 9, null, 12])
    expect(getPageSlots(9, 12)).toEqual([1, null, 8, 9, 10, 11, 12])
  })

  it('keeps seven slots with the current page and its neighbours', function ({ expect }) {
    for (let total = 8; total <= 20; total += 1) {
      for (let page = 1; page <= total; page += 1) {
        const slots = getPageSlots(page, total)
        const neighbours = [page - 1, page, page + 1].filter((n) => n >= 1 && n <= total)

        expect(slots).toHaveLength(7)
        expect(slots).toEqual(expect.arrayContaining([1, ...neighbours, total]))
      }
    }
  })
})

describe('Pagination', function () {
  it('builds each address from the pattern and marks the current page', function (context) {
    const { expect } = context
    const container = mount(<Pagination page={2} total={3} href="/{page}/?p={page}" />, context)
    const links = Array.from(container.querySelectorAll('a'))

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/1/?p=1',
      '/1/?p=1',
      '/2/?p=2',
      '/3/?p=3',
      '/3/?p=3',
    ])
    expect(container.querySelector('[aria-current="page"]')?.textContent).toBe('2')
  })

  it('makes the step past either end unavailable', function (context) {
    const { expect } = context
    const container = mount(<Pagination page={1} total={1} href="/{page}/" />, context)
    const steps = Array.from(container.querySelectorAll('[aria-disabled="true"]'))

    expect(steps.map((step) => step.getAttribute('aria-label'))).toEqual([
      'Previous page',
      'Next page',
    ])
    expect(steps.some((step) => step.hasAttribute('href'))).toBe(false)
  })
})
