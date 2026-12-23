import { describe, it } from 'vitest'
import { Button } from 'design:components/Button'
import { Indicator } from 'design:components/Indicator'
import { mount } from 'design:test-helpers'

describe('Indicator', function () {
  it('says the exact number once, and shows up to 99 of it', function ({ expect, onTestFinished }) {
    const container = mount(
      <Indicator count={100} label="100 unread messages">
        <Button>Inbox</Button>
      </Indicator>,
      { onTestFinished }
    )

    const mark = container.querySelector('[aria-hidden="true"]')

    expect(mark?.textContent).toBe('+99')
    mark?.remove()
    expect(container.textContent).toBe('Inbox100 unread messages')
  })

  it('has no text for zero, and only the label for a plain dot', function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <>
        <Indicator count={0} label="No messages">
          <Button>Inbox</Button>
        </Indicator>
        <Indicator label="Update available">
          <Button>Settings</Button>
        </Indicator>
      </>,
      { onTestFinished }
    )

    expect(container.textContent).toBe('InboxSettingsUpdate available')
  })
})
