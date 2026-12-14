-- first link
https://www.saikatsamanta.dev/blog/create-star-rating-component-with-react-and-typescript

-- second link
https://dev.to/mdmostafizurrahaman/how-to-make-a-rating-component-with-react-typescript-396p

* What component I Chose?
Star rating component: if the interactive is implemented right the user could rate by hovering over the stars.

** The reason I chose this component? I chose it because I want the user to be able to use a star rating that could either be hovered or coded to show how fun they thought it was to rank a character up.

## Implementation instructions for this project

The examples above are reference approaches. Implement the rating control in
`frontend/src/components/StarRating.tsx` and integrate it with the existing
character cards and rating API as follows:

1. Keep the component controlled by `rating` and `onRate`, and render five
   stars. To support quarter stars, divide each star into four separately
   selectable sections. Each section reports the cumulative value in
   `0.25` increments, from `0.25` through `5`.
2. Use buttons for the selectable sections. Give each button an accessible
   name that includes the character and rating value, expose whether that
   value is selected with `aria-pressed`, and preserve hover and keyboard-focus
   previews. Clear the preview when the pointer leaves or focus exits.
3. Use CSS to clip a full star glyph into quarter-width sections. Color each
   section according to the preview value, or the saved rating when there is
   no preview. Keep the existing disabled state while a save is in progress.
4. In `frontend/src/App.tsx`, pass the character's saved rating to the
   component and send the selected value through the existing
   `PATCH /api/v1/characters/:id/rating` request. Update the displayed rating
   from the successful response and show save failures as errors.
5. In `src/api/v1/validations/characterValidation.ts`, validate rating values
   in the supported range (`0.25` to `5`) with two-decimal precision. Keep the
   route documentation consistent with this range and precision. The Joi
   `precision(2)` rule rounds extra decimal places to two places.
6. Add validation tests for quarter values, whole values, values outside the
   range, and rounding to two decimal places. Run the frontend build and the
   focused backend validation tests:

   ```powershell
   cd frontend
   npm run build
   cd ..
   npm test -- --runInBand tests/characterValidation.test.ts
   ```

The current implementation uses these instructions: quarter-star buttons and
visuals are in `frontend/src/components/StarRating.tsx` and
`frontend/src/App.css`; API validation and its tests are in
`src/api/v1/validations/characterValidation.ts` and
`tests/characterValidation.test.ts`.

use the 2 code sandboxs in the 2 site links to further implement.
