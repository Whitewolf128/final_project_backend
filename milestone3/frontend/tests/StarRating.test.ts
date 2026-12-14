import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from '@jest/globals'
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
})
