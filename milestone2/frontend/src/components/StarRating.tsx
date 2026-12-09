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
  const selectedRating = Math.round(rating)
  const displayRating = hoverRating || selectedRating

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
      {Array.from({ length: STAR_COUNT }, (_, index) => {
        const star = index + 1
        const isSelected = star <= selectedRating

        return (
          <button
            className={`star-button${star <= displayRating ? ' is-active' : ''}`}
            key={star}
            type="button"
            aria-label={`Rate ${name} ${star} out of ${STAR_COUNT} stars`}
            aria-pressed={isSelected}
            disabled={disabled}
            onMouseEnter={() => setHoverRating(star)}
            onFocus={() => setHoverRating(star)}
            onClick={() => {
              setHoverRating(0)
              onRate(star)
            }}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
