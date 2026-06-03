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

## 2. Questions and answers
None at the moment

## 3. Assumptions
Limit of 100 books to keep things simple for POC

## 4. MVP scope and success criteria
Users can view their shelves.
Individual shelf screen which lists all books in that shelf.
Users can see a simple progress summary across shelves.
Books can be added and removed.
Deleting a book requires confirmation and can be cancelled.
Shelves are hardcoded as Want to Read, Reading, and Done.

## 5. Out of scope and tradeoffs
Editing book title after creation
Creating custom shelves
