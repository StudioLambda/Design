import { describe, it, vi } from 'vitest'
import { act, use, type ReactNode } from 'react'
import { Tab } from 'design:components/Tab'
import { Tabs, type TabsProps } from 'design:components/Tabs'
import { TabsList } from 'design:components/TabsList'
import { TabsPanel } from 'design:components/TabsPanel'
import { mount } from 'design:test-helpers'

interface ProjectProps extends TabsProps {
  readonly members?: ReactNode
}

function Project({ members = 'Members panel', ...props }: ProjectProps) {
  return (
    <Tabs {...props}>
      <TabsList aria-label="Project">
        <Tab value="usage">Usage</Tab>
        <Tab value="billing" disabled>
          Billing
        </Tab>
        <Tab value="members">Members</Tab>
      </TabsList>
      <TabsPanel value="usage">
        <input />
      </TabsPanel>
      <TabsPanel value="billing">Billing panel</TabsPanel>
      <TabsPanel value="members">{members}</TabsPanel>
    </Tabs>
  )
}

function getTab(container: HTMLElement, name: string) {
  return [...container.querySelectorAll<HTMLElement>('[role="tab"]')].find(
    (tab) => tab.textContent === name
  )
}

function getSelected(container: HTMLElement) {
  return container.querySelector('[aria-selected="true"]')?.textContent
}

function getShownPanel(container: HTMLElement) {
  return container.querySelector('[role="tabpanel"]:not([hidden], [inert])')
}

describe('Tabs', function () {
  it('selects with the arrow keys, past a disabled tab', function ({ expect, onTestFinished }) {
    const container = mount(<Project defaultValue="usage" />, { onTestFinished })
    const members = getTab(container, 'Members')

    getTab(container, 'Usage')?.focus()

    act(function () {
      document.activeElement?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })
      )
    })

    expect(document.activeElement).toBe(members)
    expect(getSelected(container)).toBe('Members')
    expect(members?.tabIndex).toBe(0)
    expect(getTab(container, 'Usage')?.tabIndex).toBe(-1)
    expect(getShownPanel(container)?.id).toBe(members?.getAttribute('aria-controls'))
  })

  it('keeps the state of a panel while it is hidden', function ({ expect, onTestFinished }) {
    const container = mount(<Project defaultValue="usage" />, { onTestFinished })
    const input = container.querySelector('input')

    if (input !== null) {
      input.value = 'draft'
    }

    act(function () {
      getTab(container, 'Members')?.click()
    })

    expect(getShownPanel(container)?.textContent).toBe('Members panel')

    act(function () {
      getTab(container, 'Usage')?.click()
    })

    expect(getShownPanel(container)?.querySelector('input')).toBe(input)
    expect(input?.value).toBe('draft')
  })

  it('stays at the value of the caller', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<Project value="usage" onChange={onChange} />, { onTestFinished })

    act(function () {
      getTab(container, 'Usage')?.click()
    })

    act(function () {
      getTab(container, 'Members')?.click()
    })

    expect(getSelected(container)).toBe('Usage')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('members')
  })

  it('selects a tab at once while its panel suspends', async function ({ expect, onTestFinished }) {
    const { promise, resolve } = Promise.withResolvers<string>()

    function Members() {
      return use(promise)
    }

    // The hidden panel suspends as well, which React wants awaited.
    const container = await act(async function () {
      return mount(<Project defaultValue="usage" members={<Members />} />, { onTestFinished })
    })

    await act(async function () {
      getTab(container, 'Members')?.click()
    })

    expect(getSelected(container)).toBe('Members')
    expect(getShownPanel(container)?.querySelector('input')).not.toBeNull()
    expect(getShownPanel(container)?.getAttribute('aria-busy')).toBe('true')

    await act(async function () {
      resolve('Only you')
      await promise
    })

    expect(getShownPanel(container)?.textContent).toBe('Only you')
  })
})
