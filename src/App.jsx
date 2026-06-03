import { useState } from 'react'
import { getRandomBookCoverColor, getSeedBooks } from './adapters/demo.js'

const SHELVES = [
  { id: 'want-to-read', label: 'Want to Read' },
  { id: 'reading', label: 'Reading' },
  { id: 'done', label: 'Done' },
]

const MAX_BOOKS = 100
const SKELETON_ITEMS = ['wide', 'medium', 'short']

function createBookId(books, title) {
  const nextBookNumber =
    books.reduce((highestNumber, book) => {
      const match = book.id.match(/^book-(\d+)/)
      const bookNumber = match ? Number(match[1]) : 0

      return Math.max(highestNumber, bookNumber)
    }, 0) + 1
  const titleSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  return `book-${nextBookNumber}-${titleSlug || 'untitled'}`
}

function App() {
  const [currentView, setCurrentView] = useState('main')
  const [selectedShelfId, setSelectedShelfId] = useState(null)
  const [books, setBooks] = useState(() => getSeedBooks())
  const [bookTitle, setBookTitle] = useState('')
  const [newBookShelfId, setNewBookShelfId] = useState('want-to-read')
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')
  const [confirmingDeleteBookId, setConfirmingDeleteBookId] = useState(null)
  const [moveNotice, setMoveNotice] = useState(null)

  const selectedShelf = SHELVES.find((shelf) => shelf.id === selectedShelfId)
  const totalBooks = books.length
  const booksByShelf = SHELVES.reduce((groupedBooks, shelf) => {
    groupedBooks[shelf.id] = [...books]
      .filter((book) => book.shelfId === shelf.id)
      .sort((firstBook, secondBook) =>
        firstBook.title.localeCompare(secondBook.title),
      )

    return groupedBooks
  }, {})
  const selectedShelfBooks = selectedShelf ? booksByShelf[selectedShelf.id] : []
  const completedBooks = booksByShelf.done.length
  const completionPercent =
    totalBooks === 0 ? 0 : Math.round((completedBooks / totalBooks) * 100)

  function showMainView() {
    setCurrentView('main')
    setSelectedShelfId(null)
    setConfirmingDeleteBookId(null)
    setMoveNotice(null)
  }

  function showAddBookView() {
    setCurrentView('addBook')
    setConfirmingDeleteBookId(null)
    setMoveNotice(null)
    setFormError('')
    setFormSuccess('')
  }

  function showShelfView(shelfId) {
    setSelectedShelfId(shelfId)
    setCurrentView('shelf')
    setConfirmingDeleteBookId(null)
    setMoveNotice(null)
  }

  function handleAddBook(event) {
    event.preventDefault()

    const trimmedTitle = bookTitle.trim()
    const normalizedTitle = trimmedTitle.toLowerCase()
    const titleExists = books.some(
      (book) => book.title.trim().toLowerCase() === normalizedTitle,
    )
    const selectedShelfLabel = SHELVES.find(
      (shelf) => shelf.id === newBookShelfId,
    )?.label

    setFormSuccess('')

    if (!trimmedTitle) {
      setFormError('Enter a book title before adding it.')
      return
    }

    if (titleExists) {
      setFormError('That title is already in your reading list.')
      return
    }

    if (books.length >= MAX_BOOKS) {
      setFormError(`This list is limited to ${MAX_BOOKS} books.`)
      return
    }

    setBooks((currentBooks) => [
      ...currentBooks,
      {
        id: createBookId(currentBooks, trimmedTitle),
        title: trimmedTitle,
        shelfId: newBookShelfId,
        coverColor: getRandomBookCoverColor(),
      },
    ])
    setBookTitle('')
    setFormError('')
    setFormSuccess(`${trimmedTitle} was added to ${selectedShelfLabel}.`)
  }

  function handleMoveBook(bookId, shelfId) {
    const movedBook = books.find((book) => book.id === bookId)
    const destinationShelf = SHELVES.find((shelf) => shelf.id === shelfId)

    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId ? { ...book, shelfId } : book,
      ),
    )
    setMoveNotice(
      movedBook && destinationShelf && movedBook.shelfId !== shelfId
        ? {
            bookTitle: movedBook.title,
            shelfLabel: destinationShelf.label,
          }
        : null,
    )
    setConfirmingDeleteBookId(null)
  }

  function handleDeleteBook(bookId) {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== bookId))
    setConfirmingDeleteBookId(null)
    setMoveNotice(null)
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
              onClick={showAddBookView}
            >
              Add Book
            </button>
          </div>

          <section className="summary-panel" aria-labelledby="summary-title">
            <div>
              <p className="eyebrow" id="summary-title">
                Progress summary
              </p>
              <p className="summary-value">{totalBooks}</p>
              <p className="summary-label">books cataloged across all shelves</p>
            </div>
            <div
              className="completion-panel"
              aria-label={`${completionPercent}% of cataloged books are done`}
            >
              <span>{completionPercent}%</span>
              <p>done</p>
            </div>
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
                <div
                  className={`book-spine-strip ${
                    booksByShelf[shelf.id].length === 0 ? 'is-empty' : ''
                  }`}
                  aria-hidden="true"
                >
                  {booksByShelf[shelf.id].length > 0
                    ? booksByShelf[shelf.id].slice(0, 3).map((book) => (
                        <span
                          key={book.id}
                          style={{ '--cover-color': book.coverColor }}
                        />
                      ))
                    : SKELETON_ITEMS.map((item) => (
                        <span className="skeleton-spine" key={item} />
                      ))}
                </div>
                <div className="shelf-card-heading">
                  <p className="shelf-kicker">Shelf</p>
                  <h2>{shelf.label}</h2>
                  <p className="shelf-count">
                    {booksByShelf[shelf.id].length}{' '}
                    {booksByShelf[shelf.id].length === 1 ? 'book' : 'books'}
                  </p>
                </div>
                {booksByShelf[shelf.id].length > 0 ? (
                  <ul className="preview-list">
                    {booksByShelf[shelf.id].slice(0, 3).map((book) => (
                      <li
                        key={book.id}
                        style={{ '--cover-color': book.coverColor }}
                      >
                        {book.title}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="empty-note">
                    <p>No books on this shelf yet.</p>
                    <div className="skeleton-list" aria-hidden="true">
                      {SKELETON_ITEMS.map((item) => (
                        <span className={`skeleton-line ${item}`} key={item} />
                      ))}
                    </div>
                  </div>
                )}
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
          <form className="book-form" noValidate onSubmit={handleAddBook}>
            <div className="field-group">
              <label htmlFor="book-title">Book title</label>
              <input
                id="book-title"
                name="book-title"
                type="text"
                value={bookTitle}
                aria-describedby="book-title-help form-feedback"
                aria-invalid={formError ? 'true' : 'false'}
                autoComplete="off"
                onChange={(event) => {
                  setBookTitle(event.target.value)
                  setFormError('')
                  setFormSuccess('')
                }}
              />
              <p className="field-help" id="book-title-help">
                Titles must be unique. You can catalog up to {MAX_BOOKS} books.
              </p>
            </div>

            <div className="field-group">
              <label htmlFor="book-shelf">Starting shelf</label>
              <select
                id="book-shelf"
                name="book-shelf"
                value={newBookShelfId}
                onChange={(event) => {
                  setNewBookShelfId(event.target.value)
                  setFormSuccess('')
                }}
              >
                {SHELVES.map((shelf) => (
                  <option key={shelf.id} value={shelf.id}>
                    {shelf.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button
                className="button button-primary"
                type="submit"
                disabled={books.length >= MAX_BOOKS}
              >
                Add to List
              </button>
              <p className="book-limit">{books.length} / {MAX_BOOKS} books</p>
            </div>

            <div className="form-feedback" id="form-feedback" aria-live="polite">
              {formError && <p className="error-message">{formError}</p>}
              {formSuccess && <p className="success-message">{formSuccess}</p>}
            </div>
          </form>
        </section>
      )}

      {currentView === 'shelf' && selectedShelf && (
        <section className="view-panel shelf-panel" aria-labelledby="shelf-title">
          <button className="button button-ghost" type="button" onClick={showMainView}>
            Back to Shelves
          </button>
          <div className="view-copy shelf-view-copy">
            <p className="eyebrow">Shelf view</p>
            <h1 id="shelf-title">{selectedShelf.label}</h1>
            <p>
              {selectedShelfBooks.length}{' '}
              {selectedShelfBooks.length === 1 ? 'book' : 'books'} on this shelf.
            </p>
          </div>
          {moveNotice && (
            <aside className="move-notice" aria-live="polite">
              <div>
                <p className="shelf-kicker">Moved</p>
                <p>
                  <strong>{moveNotice.bookTitle}</strong> moved to{' '}
                  {moveNotice.shelfLabel}.
                </p>
              </div>
              <button
                className="button button-ghost"
                type="button"
                onClick={() => setMoveNotice(null)}
              >
                Dismiss
              </button>
            </aside>
          )}
          {selectedShelfBooks.length > 0 ? (
            <ul className="shelf-book-list" aria-label={`${selectedShelf.label} books`}>
              {selectedShelfBooks.map((book) => {
                const moveControlId = `move-${book.id}`
                const isConfirmingDelete = confirmingDeleteBookId === book.id

                return (
                  <li
                    className="shelf-book-row"
                    key={book.id}
                    style={{ '--cover-color': book.coverColor }}
                  >
                    <div className="book-row-title">
                      <span className="book-cover-swatch" aria-hidden="true" />
                      <p className="shelf-kicker">Book</p>
                      <h2>{book.title}</h2>
                    </div>

                    <div className="book-row-controls">
                      <div className="field-group compact-field">
                        <label htmlFor={moveControlId}>Move to</label>
                        <select
                          id={moveControlId}
                          value={book.shelfId}
                          onChange={(event) =>
                            handleMoveBook(book.id, event.target.value)
                          }
                        >
                          {SHELVES.map((shelf) => (
                            <option key={shelf.id} value={shelf.id}>
                              {shelf.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {isConfirmingDelete ? (
                        <div
                          className="delete-confirmation"
                          aria-label={`Confirm deleting ${book.title}`}
                        >
                          <p>Delete this book?</p>
                          <div className="confirmation-actions">
                            <button
                              className="button button-danger"
                              type="button"
                              onClick={() => handleDeleteBook(book.id)}
                            >
                              Confirm
                            </button>
                            <button
                              className="button button-ghost"
                              type="button"
                              onClick={() => setConfirmingDeleteBookId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          className="button button-danger"
                          type="button"
                          onClick={() => setConfirmingDeleteBookId(book.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="shelf-empty-state">
              <p>No books on this shelf yet.</p>
              <div className="skeleton-list large" aria-hidden="true">
                {SKELETON_ITEMS.map((item) => (
                  <span className={`skeleton-line ${item}`} key={item} />
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  )
}

export default App
