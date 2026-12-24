import { describe, it } from 'vitest'
import { act, useState } from 'react'
import { Button } from 'design:components/Button'
import { Header } from 'design:components/Header'
import { HeaderMark } from 'design:components/HeaderMark'
import { NavigationLink } from 'design:components/NavigationLink'
import { mount } from 'design:test-helpers'

describe('Header', function () {
  it('keeps the last view out of reach until it has faded out', function ({
    expect,
    onTestFinished,
  }) {
    function Page() {
      const [isArticle, setIsArticle] = useState(false)

      return (
        <Header
          view={isArticle ? 'article' : 'links'}
          actions={
            isArticle && (
              <Button variant="bare">
                <HeaderMark />
                Contents
              </Button>
            )
          }>
          {!isArticle && (
            <NavigationLink href="#" aria-current="page" onClick={() => setIsArticle(true)}>
              Writing
            </NavigationLink>
          )}
        </Header>
      )
    }

    const container = mount(<Page />, { onTestFinished })

    act(() => container.querySelector('a')?.click())

    const links = container.querySelector<HTMLElement>('[data-view="links"]')

    expect(links?.inert).toBe(true)
    expect(container.querySelectorAll('[data-view] [data-highlight]')).toHaveLength(1)
    expect(container.querySelector('button [data-highlight]')).not.toBe(null)

    act(function () {
      const event = new Event('transitionend', { bubbles: true })

      links?.dispatchEvent(Object.assign(event, { propertyName: 'opacity' }))
    })

    expect(container.querySelector('[data-view="links"]')).toBe(null)
  })
})
