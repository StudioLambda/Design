import { describe, it } from 'vitest'
import { act } from 'react'
import { Avatar } from 'design:components/Avatar'
import { AvatarGroup } from 'design:components/AvatarGroup'
import { mount } from 'design:test-helpers'

describe('Avatar', function () {
  it('says the name and the status, and keeps the initials behind a broken picture', function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Avatar name="Ana Puig" src="/missing.jpg" status="away" />, {
      onTestFinished,
    })
    const image = container.querySelector('img')

    act(function () {
      image?.dispatchEvent(new Event('error'))
    })

    expect(container.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe(
      'Ana Puig, Away'
    )
    expect(image?.dataset['status']).toBe('failed')
    expect(container.textContent).toBe('A\u200CP')
  })

  it('counts the avatars that a group leaves out', function ({ expect, onTestFinished }) {
    const container = mount(
      <AvatarGroup max={2}>
        {['Ana', 'Marc', 'Noor', 'Pol'].map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>,
      { onTestFinished }
    )
    const labels = Array.from(container.querySelectorAll('[role="img"]'), (element) =>
      element.getAttribute('aria-label')
    )

    expect(labels).toEqual(['Ana', 'Marc', '2 more'])
  })
})
