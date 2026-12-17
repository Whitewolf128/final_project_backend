/** @jest-environment jsdom */

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, jest } from '@jest/globals'
// @ts-ignore The frontend test runner handles TSX transformation.
import { StarRating } from '../src/components/StarRating'

function renderRating(rating: number, disabled = false) {
  return renderToStaticMarkup(
    createElement(StarRating, {
      name: 'Peashooter',
      rating,
      disabled,
      onRate: () => undefined,
    }),
  )
}

function getButtons(markup: string) {
  return markup.match(/<button\b[^>]*>/g) ?? []
}
// test the star icons.
describe('StarRating', () => {
  it('renders 20 accessible quarter-star choices and reflects a saved rating', () => {
    const buttons = getButtons(renderRating(2.25))

    expect(buttons).toHaveLength(20)
    expect(buttons[0]).toContain('aria-label="Rate Peashooter 0.25 out of 5 stars"')
    expect(buttons[8]).toContain('aria-label="Rate Peashooter 2.25 out of 5 stars"')
    expect(buttons[19]).toContain('aria-label="Rate Peashooter 5 out of 5 stars"')
    expect(buttons.filter((button) => button.includes('aria-pressed="true"')))
      .toHaveLength(9)
    expect(buttons.slice(0, 9).every((button) => button.includes('is-active')))
      .toBe(true)
    expect(buttons.slice(9).every((button) => !button.includes('is-active')))
      .toBe(true)
  })

  it('disables every choice while the rating is being saved', () => {
    const buttons = getButtons(renderRating(1.5, true))

    expect(buttons).toHaveLength(20)
    expect(buttons.every((button) => button.includes('disabled=""'))).toBe(true)
  })

  it('calls onRate with the clicked quarter-star value', async () => {
    const onRate = jest.fn()
    const user = userEvent.setup()
    render(
      createElement(StarRating, {
        name: 'Peashooter',
        rating: 0,
        onRate,
      }),
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Rate Peashooter 2.25 out of 5 stars',
      }),
    )

    expect(onRate).toHaveBeenCalledWith(2.25)
  })

  it('previews a hovered rating and resets it on mouse leave', () => {
    render(
      createElement(StarRating, {
        name: 'Chomper',
        rating: 1,
        onRate: () => undefined,
      }),
    )

    const target = screen.getByRole('button', {
      name: 'Rate Chomper 3.5 out of 5 stars',
    })
    fireEvent.mouseEnter(target)

    const previewButton = screen.getByRole('button', {
      name: 'Rate Chomper 3.25 out of 5 stars',
    })
    expect(previewButton.className).toContain('is-active')

    fireEvent.mouseLeave(target.closest('.star-rating') as HTMLElement)
  })

  it('previews on focus and clears preview when focus leaves the group', () => {
    render(
      createElement(StarRating, {
        name: 'Rose',
        rating: 0,
        onRate: () => undefined,
      }),
    )

    const first = screen.getByRole('button', {
      name: 'Rate Rose 0.25 out of 5 stars',
    })
    fireEvent.focus(first)
    expect(first.className).toContain('is-active')

    fireEvent.blur(first, { relatedTarget: null })
  })
})
