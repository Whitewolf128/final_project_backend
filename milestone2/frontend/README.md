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

## Character photos

Each character card lets you upload a JPEG, PNG, or WebP photo (up to 5 MB).
The backend validates the image, stores it in Firebase Storage, saves its
download URL with the character in Firestore, and returns it for display.

Set `FIREBASE_STORAGE_BUCKET` in the backend environment to the bucket name
shown in Firebase Console under Storage. The backend service account must have
permission to write to that bucket. Do not put service account credentials in
the frontend. In PowerShell, set the value in the terminal used to start the
backend:

```powershell
$env:FIREBASE_STORAGE_BUCKET = "<bucket-name-from-Firebase-Console>"
npm start
```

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
