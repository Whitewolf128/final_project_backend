# Character Fun Ratings

A React and TypeScript frontend for browsing characters and rating how fun they
are to play. Ratings use a five-star scale and are saved through the backend to
Firebase.

## Run locally

Start the backend from `milestone3` in one terminal:

```powershell
npm start
```

In `milestone3\frontend`, create a `.env.local` file with your Firebase web app
configuration:

```text
VITE_FIREBASE_API_KEY=<web-api-key>
VITE_FIREBASE_AUTH_DOMAIN=<project-id>.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=<project-id>
VITE_FIREBASE_APP_ID=<web-app-id>
```

Enable Email/Password sign-in in Firebase Authentication. The signed-in account
must have an `admin`, `manager`, or `officer` role claim to view characters;
only `admin` and `manager` accounts can save ratings.

Start the frontend in another terminal:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Its development server proxies `/api`
requests to the backend at `http://localhost:3000`.

Open the local URL printed by Vite and sign in with a Firebase account. Vite
proxies `/api` requests to the backend at `http://localhost:3000`. The frontend
uses the Firebase web SDK to obtain an ID token for protected API requests; it
does not access Firestore directly.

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
Authorization: Bearer <firebase-id-token>

{"rating": 4.25}
```

Ratings are rounded to two decimal places by the backend. The frontend displays
the updated rating after the backend confirms the save; failed requests are
shown as errors.
