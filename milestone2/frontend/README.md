# Character Fun Ratings

A React and TypeScript frontend for browsing characters and rating how fun they
are to play. Ratings use a five-star scale and are saved through the backend to
Firebase.

## Run locally

Start the backend from `milestone2` in one terminal:

```powershell
npm start
```

Start the frontend from `milestone2\frontend` in another terminal:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Its development server proxies `/api`
requests to the backend at `http://localhost:3000`.

The backend must be configured to connect to Firebase before saving ratings.
The frontend does not connect to Firebase directly.

## Rating API

The app loads characters from `GET /api/v1/characters/`. Selecting a quarter
star sends the chosen rating, from 0.25 to 5, to:

```http
PATCH /api/v1/characters/:id/rating
Content-Type: application/json

{"rating": 4.25}
```

Ratings are rounded to two decimal places by the backend. The frontend displays
the updated rating after the backend confirms the save; failed requests are
shown as errors.
