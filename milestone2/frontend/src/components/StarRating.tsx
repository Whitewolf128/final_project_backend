import { useState } from 'react'

interface StarRatingProps {
  name: string
  rating: number
  disabled?: boolean
  onRate: (rating: number) => void
}

const STAR_COUNT = 5

export function StarRating({
  name,
  rating,
  disabled = false,
  onRate,
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0)
  const displayRating = hoverRating || rating

  return (
    <div
      className="star-rating"
      role="group"
      aria-label={`Rate ${name} for fun`}
      onMouseLeave={() => setHoverRating(0)}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setHoverRating(0)
        }
      }}
    >
      {Array.from({ length: STAR_COUNT * 4 }, (_, index) => {
        const value = (index + 1) / 4
        const quarter = index % 4

        return (
          <button
            className={`star-button${value <= displayRating ? ' is-active' : ''}`}
            key={value}
            type="button"
            aria-label={`Rate ${name} ${value} out of ${STAR_COUNT} stars`}
            aria-pressed={value <= rating}
            disabled={disabled}
            onMouseEnter={() => setHoverRating(value)}
            onFocus={() => setHoverRating(value)}
            onClick={() => {
              setHoverRating(0)
              onRate(value)
            }}
          >
            <span
              className={
                quarter === 0 ? 'star-glyph' : `star-glyph is-quarter-${quarter}`
              }
            >
              ★
            </span>
          </button>
        )
      })}
    </div>
  )
}
