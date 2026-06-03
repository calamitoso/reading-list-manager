# Solution design

# Product brief

Build a reading list manager. The user can add books they want to read, move them through three stages — Want to Read, Reading, and Done — and see a summary of their progress across all stages.

## 1. Problem restatement
A reading list manager. 

Users can add books. They can't add the same book (by title) twice. They can't add more than the max limit of books configured initially to 100.

There is a concept of 3 shelves: Want to Read, Reading, and Done.

New books default to want to read but user can choose where to place them when they add them.

Shelves display books sorted alphabetically.

Moving books across shelves is achieved by selecting to which shelve the user wants to move the book. There's no restriction to how many times books are moved.

Books can be deleted. Requires user confirmation. Delete action can be cancelled. 

## 4. MVP scope and success criteria
Users can view their shelves.
Individual shelf screen which lists all books in that shelf.
Users can see a simple progress summary across shelves.
Books can be added and removed.
Deleting a book requires confirmation and can be cancelled.
Shelves are hardcoded as Want to Read, Reading, and Done.


## 1. Solution summary
A react application. No routing, views are managed with internal state for simplicity. No deep linking. All state is client-side. Use in-memory state for the MVP unless localStorage persistence is explicitly added.

## 2. State
State is managed internally with useState or useReducer if derived state is needed.

Primary state:
- currentView: 'main' | 'addBook' | 'shelf'
- selectedShelfId: 'want-to-read' | 'reading' | 'done' | null
- books: Array<Book>

Derived values:
- Books grouped by shelf from the single books array.
- Books sorted alphabetically by title within each shelf.
- Progress summary counts from the single books array.

## 3. Data model
Data models are plain JavaScript-friendly objects.

Shelf:
- id: 'want-to-read' | 'reading' | 'done'
- label: 'Want to Read' | 'Reading' | 'Done'

Book:
- id: string
- title: string
- shelfId: 'want-to-read' | 'reading' | 'done'
- coverColor: string


## 4. Views (state machine)
Main view (01)
 - Add book button: navigates to add book view
 - Three shelves
     - Each shelve presents a sampling of its contents. Depending on screen size we will able to display only a few. Horizontal scroll is suggested to see the rest of the contents. There is a button that takes user to indvidual shelf view
 - Summary box with tallies
Add book view (02)
 - Back to main: navigates to main view
 - Text input for title: validates no duplication (case insensitive), no empty, no going over limit
 - Current shelf defaults to want to read
 - Submit
     - After submit clear form to allow to add another
Individual shelf view (03)
 - Back to main: navigates to main view
 - See all books in list form
 - Each book can be moved to another shelf by selecting the destination shelf
 - Each book can be deleted after confirmation, with cancellation leaving the book unchanged


## 5. Implementation sequence

- Build scaffolding all views and navigation buttons
- Main view
- Add book view 
- Individual shelf view
- Apply design polish
- Run quality gates
- Commit
