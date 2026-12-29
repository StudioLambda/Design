import { describe, it } from 'vitest'
import { act } from 'react'
import { NavigationLink } from 'design:components/NavigationLink'
import { Sidebar } from 'design:components/Sidebar'
import { SidebarGroup } from 'design:components/SidebarGroup'
import { SidebarToggle } from 'design:components/SidebarToggle'
import { mount } from 'design:test-helpers'

describe('SidebarToggle', function () {
  it('says that the sidebar is collapsed, and the links keep their names', function ({
    expect,
    onTestFinished,
  }) {
    const calls: boolean[] = []

    const container = mount(
      <Sidebar>
        <SidebarGroup>
          <NavigationLink href="/projects/" icon={<svg aria-hidden="true" />}>
            Projects
          </NavigationLink>
        </SidebarGroup>
        <SidebarToggle onChange={(isCollapsed) => calls.push(isCollapsed)} />
      </Sidebar>,
      { onTestFinished }
    )
    // The stylesheet of Sidebar looks for exactly this.
    const toggle = container.querySelector<HTMLElement>('nav > div > button[aria-pressed]')

    expect(toggle?.getAttribute('aria-pressed')).toBe('false')

    act(function () {
      toggle?.click()
    })

    expect(toggle?.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('a')?.textContent).toBe('Projects')

    act(function () {
      toggle?.click()
    })

    expect(calls).toEqual([true, false])
  })
})
