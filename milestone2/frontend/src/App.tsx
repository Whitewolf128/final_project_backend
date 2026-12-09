import { useEffect, useMemo, useState } from 'react'
import { StarRating } from './components/StarRating'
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
}

interface CharactersResponse {
  data: Character[]
}

interface CharacterResponse {
  data: Character
}

async function getErrorMessage(response: Response): Promise<string> {
  try {
    const body: { error?: string; message?: string } = await response.json()
    return body.error ?? body.message ?? `Request failed (${response.status})`
  } catch {
    return `Request failed (${response.status})`
  }
}

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [savingIds, setSavingIds] = useState<Set<number>>(() => new Set())
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCharacters() {
      try {
        const response = await fetch('/api/v1/characters/', {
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
  }, [])

  const visibleCharacters = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return characters

    return characters.filter((character) =>
      `${character.name} ${character.type} ${character.plantOrZombie}`
        .toLocaleLowerCase()
        .includes(query),
    )
  }, [characters, search])

  async function saveRating(id: number, rating: number) {
    if (savingIds.has(id)) return

    setError(null)
    setSavingIds((current) => new Set(current).add(id))

    try {
      const response = await fetch(`/api/v1/characters/${id}/rating`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating }),
      })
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

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Plants vs. Zombies: Garden Warfare 2</p>
        <h1>Character fun ratings</h1>
        <p className="intro">
          Pick a character and rate how much fun they are to play.
        </p>
      </header>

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
                <div className="character-heading">
                  <div>
                    <h3>{character.name}</h3>
                    <p className="character-type">
                      {character.plantOrZombie} · {character.type}
                    </p>
                  </div>
                  <span className="character-rarity">{character.rarity}</span>
                </div>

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
