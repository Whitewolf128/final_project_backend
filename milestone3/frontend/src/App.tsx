/*
  the main structure of the page to allow each entry to be visible
*/
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { StarRating } from './components/StarRating'
import { auth, firebaseConfigError } from './firebase'
import './App.css'

interface Character {
  id: number
  name: string
  type: string
  plantOrZombie: string
  rarity: string
  element: string
  level: number
  rating: number
  photoUrl?: string
}

interface CharactersResponse {
  data: Character[]
}

interface CharacterResponse {
  data: Character
}

async function getErrorMessage(response: Response): Promise<string> {
  try {
    const body: {
      error?: string | { message?: string }
      message?: string
    } = await response.json()
    return (
      (typeof body.error === 'string' ? body.error : body.error?.message) ??
      body.message ??
      `Request failed (${response.status})`
    )
  } catch {
    return `Request failed (${response.status})`
  }
}

async function authenticatedFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const user = auth?.currentUser
  if (!user) {
    throw new Error('Sign in before accessing characters.')
  }

  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${await user.getIdToken()}`)
  return fetch(input, { ...init, headers })
}

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [authLoading, setAuthLoading] = useState(Boolean(auth))
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signingIn, setSigningIn] = useState(false)
  const [savingIds, setSavingIds] = useState<Set<number>>(() => new Set())
  const [uploadingPhotoIds, setUploadingPhotoIds] = useState<Set<number>>(
    () => new Set(),
  )
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!auth) return

    return onAuthStateChanged(auth, (user) => {
      setUserEmail(user?.email ?? null)
      setCharacters([])
      setLoading(Boolean(user))
      setError(null)
      setAuthLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!auth || !userEmail) return

    const controller = new AbortController()

    async function loadCharacters() {
      try {
        const response = await authenticatedFetch('/api/v1/characters/', {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(await getErrorMessage(response))
        }

        const result = (await response.json()) as CharactersResponse
        setCharacters(result.data)
      } catch (requestError: unknown) {
        if (
          requestError instanceof DOMException &&
          requestError.name === 'AbortError'
        ) {
          return
        }
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Could not load characters.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadCharacters()
    return () => controller.abort()
  }, [userEmail])

  const visibleCharacters = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return characters

    return characters.filter((character) =>
      `${character.id} ${character.name} ${character.type} ${character.plantOrZombie}`
        .toLocaleLowerCase()
        .includes(query),
    )
  }, [characters, search])

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!auth) return

    setError(null)
    setSigningIn(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      setPassword('')
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not sign in.',
      )
    } finally {
      setSigningIn(false)
    }
  }

  async function handleSignOut() {
    if (!auth) return

    try {
      await signOut(auth)
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not sign out.',
      )
    }
  }

  async function saveRating(id: number, rating: number) {
    if (savingIds.has(id)) return

    setError(null)
    setSavingIds((current) => new Set(current).add(id))

    try {
      const response = await authenticatedFetch(
        `/api/v1/characters/${id}/rating`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rating }),
        },
      )
      if (!response.ok) {
        throw new Error(await getErrorMessage(response))
      }

      const result = (await response.json()) as CharacterResponse
      setCharacters((current) =>
        current.map((character) =>
          character.id === id ? result.data : character,
        ),
      )
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not save this rating.',
      )
    } finally {
      setSavingIds((current) => {
        const next = new Set(current)
        next.delete(id)
        return next
      })
    }
  }

  async function uploadPhoto(id: number, file: File) {
    if (uploadingPhotoIds.has(id)) return

    setError(null)
    setUploadingPhotoIds((current) => new Set(current).add(id))

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await authenticatedFetch(
        `/api/v1/characters/${id}/photo`,
        {
          method: 'POST',
          body: formData,
        },
      )
      if (!response.ok) {
        throw new Error(await getErrorMessage(response))
      }

      const result = (await response.json()) as CharacterResponse
      setCharacters((current) =>
        current.map((character) =>
          character.id === id ? result.data : character,
        ),
      )
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not upload this photo.',
      )
    } finally {
      setUploadingPhotoIds((current) => {
        const next = new Set(current)
        next.delete(id)
        return next
      })
    }
  }

  const pageHeader = (
    <header className="page-header">
      <p className="eyebrow">Plants vs. Zombies: Garden Warfare 2</p>
      <h1>Character fun ratings</h1>
      <p className="intro">
        Pick a character and rate how much fun they are to play.
      </p>
      {userEmail && (
        <div className="account-bar">
          <span>Signed in as {userEmail}</span>
          <button type="button" onClick={() => void handleSignOut()}>
            Sign out
          </button>
        </div>
      )}
    </header>
  )

  if (authLoading) {
    return (
      <main className="app-shell">
        {pageHeader}
        <p className="status-message" role="status">
          Checking sign-in…
        </p>
      </main>
    )
  }

  if (!userEmail) {
    return (
      <main className="app-shell">
        {pageHeader}
        <section className="character-section" aria-labelledby="signin-title">
          <h2 id="signin-title">Sign in to view your characters</h2>
          <p className="section-description">
            Use a Firebase account with a character access role.
          </p>
          {firebaseConfigError && (
            <p className="error-message" role="alert">
              {firebaseConfigError}
            </p>
          )}
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          <form
            className="sign-in-form"
            onSubmit={(event) => void handleSignIn(event)}
          >
            <label>
              Email
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <button type="submit" disabled={!auth || signingIn}>
              {signingIn ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell">
      {pageHeader}
      <section className="character-section" aria-labelledby="characters-title">
        <div className="section-heading">
          <div>
            <h2 id="characters-title">Characters</h2>
            <p className="section-description">
              Your ratings are saved to Firebase.
            </p>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search characters</span>
            <input
              type="search"
              placeholder="Search characters"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <p className="status-message" role="status">
            Loading characters…
          </p>
        ) : visibleCharacters.length === 0 ? (
          <p className="status-message">
            {characters.length === 0
              ? 'No characters were returned by the API.'
              : 'No characters match your search.'}
          </p>
        ) : (
          <div className="character-grid">
            {visibleCharacters.map((character) => (
              <article className="character-card" key={character.id}>
                {character.photoUrl && (
                  <img
                    className="character-photo"
                    src={character.photoUrl}
                    alt={character.name}
                  />
                )}
                <div className="character-heading">
                  <div>
                    <h3>{character.name}</h3>
                    <p className="character-type">
                      {character.plantOrZombie} · {character.type} {character.id}
                    </p>
                  </div>
                  <span className="character-rarity">{character.rarity}</span>
                </div>

                <label className="photo-upload">
                  <span>
                    {uploadingPhotoIds.has(character.id)
                      ? 'Uploading photo…'
                      : character.photoUrl
                        ? 'Change photo'
                        : 'Upload photo'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={uploadingPhotoIds.has(character.id)}
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0]
                      if (file) void uploadPhoto(character.id, file)
                      event.currentTarget.value = ''
                    }}
                  />
                </label>

                <dl className="character-details">
                  <div>
                    <dt>Element</dt>
                    <dd>{character.element}</dd>
                  </div>
                  <div>
                    <dt>Level</dt>
                    <dd>{character.level}</dd>
                  </div>
                </dl>

                <div className="rating-row">
                  <div>
                    <p className="rating-title">Fun rating</p>
                    <p className="rating-value" aria-live="polite">
                      {character.rating > 0
                        ? `${character.rating} / 5`
                        : 'Not rated yet'}
                    </p>
                  </div>
                  <StarRating
                    name={character.name}
                    rating={character.rating}
                    disabled={savingIds.has(character.id)}
                    onRate={(rating) => void saveRating(character.id, rating)}
                  />
                </div>
                {savingIds.has(character.id) && (
                  <p className="saving-message" role="status">
                    Saving rating…
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
