import { useState } from 'react'
import { getSeedBooks } from './adapters/demo.js'

const SHELVES = [
  { id: 'want-to-read', label: 'Want to Read' },
  { id: 'reading', label: 'Reading' },
  { id: 'done', label: 'Done' },
]

function App() {
  const [currentView, setCurrentView] = useState('main')
  const [selectedShelfId, setSelectedShelfId] = useState(null)
  const [books] = useState(() => getSeedBooks())

  const selectedShelf = SHELVES.find((shelf) => shelf.id === selectedShelfId)
  const booksByShelf = SHELVES.reduce((groupedBooks, shelf) => {
    groupedBooks[shelf.id] = [...books]
      .filter((book) => book.shelfId === shelf.id)
      .sort((firstBook, secondBook) =>
        firstBook.title.localeCompare(secondBook.title),
      )

    return groupedBooks
  }, {})
  const selectedShelfBooks = selectedShelf ? booksByShelf[selectedShelf.id] : []

  function showMainView() {
    setCurrentView('main')
    setSelectedShelfId(null)
  }

  function showShelfView(shelfId) {
    setSelectedShelfId(shelfId)
    setCurrentView('shelf')
  }

  return (
    <main className="app-shell">
      {currentView === 'main' && (
        <section className="view-panel" aria-labelledby="main-title">
          <div className="app-heading">
            <p className="eyebrow">Personal catalog</p>
            <h1 id="main-title">Reading List Manager</h1>
            <button
              className="button button-primary"
              type="button"
              onClick={() => setCurrentView('addBook')}
            >
              Add Book
            </button>
          </div>

          <section className="summary-panel" aria-label="Progress summary">
            <p className="summary-value">{books.length}</p>
            <p className="summary-label">books cataloged across all shelves</p>
            <dl className="summary-counts">
              {SHELVES.map((shelf) => (
                <div key={shelf.id}>
                  <dt>{shelf.label}</dt>
                  <dd>{booksByShelf[shelf.id].length}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="shelf-grid" aria-label="Reading shelves">
            {SHELVES.map((shelf) => (
              <article className="shelf-card" key={shelf.id}>
                {booksByShelf[shelf.id].length > 0 && (
                  <div className="book-spine-strip" aria-hidden="true">
                    {booksByShelf[shelf.id].slice(0, 3).map((book) => (
                      <span key={book.id} />
                    ))}
                  </div>
                )}
                <div>
                  <p className="shelf-kicker">Shelf</p>
                  <h2>{shelf.label}</h2>
                  <p className="shelf-count">
                    {booksByShelf[shelf.id].length}{' '}
                    {booksByShelf[shelf.id].length === 1 ? 'book' : 'books'}
                  </p>
                </div>
                <ul className="preview-list">
                  {booksByShelf[shelf.id].slice(0, 3).map((book) => (
                    <li key={book.id}>{book.title}</li>
                  ))}
                </ul>
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={() => showShelfView(shelf.id)}
                >
                  View Shelf
                </button>
              </article>
            ))}
          </section>
        </section>
      )}

      {currentView === 'addBook' && (
        <section className="view-panel narrow-panel" aria-labelledby="add-title">
          <button className="button button-ghost" type="button" onClick={showMainView}>
            Back to Shelves
          </button>
          <div className="view-copy">
            <p className="eyebrow">Catalog entry</p>
            <h1 id="add-title">Add a Book</h1>
            <p>A quiet place to catalog the next title for your shelves.</p>
          </div>
        </section>
      )}

      {currentView === 'shelf' && selectedShelf && (
        <section className="view-panel" aria-labelledby="shelf-title">
          <button className="button button-ghost" type="button" onClick={showMainView}>
            Back to Shelves
          </button>
          <div className="view-copy">
            <p className="eyebrow">Shelf view</p>
            <h1 id="shelf-title">{selectedShelf.label}</h1>
            <p>This shelf is ready for the books that belong here.</p>
          </div>
          <ul className="shelf-book-list" aria-label={`${selectedShelf.label} books`}>
            {selectedShelfBooks.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}

export default App
