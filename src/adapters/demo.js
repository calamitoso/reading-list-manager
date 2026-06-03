/**
 * Demo adapters
 *
 * All values that can be overridden in demo mode go through this module.
 * App code never reads from window.__DEMO__ directly — it always calls an adapter.
 *
 * DemoPanel writes to window.__DEMO__ when controls change.
 * Adapters read from window.__DEMO__ with safe fallbacks to real values.
 *
 * To add a new overridable value:
 *   1. Add a control to DemoPanel
 *   2. Add an adapter function here
 *   3. Use the adapter in app code — never window.__DEMO__ directly
 */

/**
 * Returns the current date for the application.
 * In demo mode, returns window.__DEMO__.currentDate if set.
 * @returns {Date}
 */
export function getCurrentDate() {
  return window.__DEMO__?.currentDate
    ? new Date(window.__DEMO__.currentDate)
    : new Date()
}

/**
 * Returns the current date as an ISO date string (YYYY-MM-DD).
 * @returns {string}
 */
export function getCurrentDateString() {
  return getCurrentDate().toISOString().split('T')[0]
}

/**
 * Returns the tick interval in milliseconds.
 * In demo mode, returns window.__DEMO__.tickSpeed if set.
 * Default is 1000ms (1 second).
 * @returns {number}
 */
export function getTickSpeed() {
  return window.__DEMO__?.tickSpeed ?? 1000
}

const SEEDED_BOOKS = [
  { id: 'book-1', title: 'A Wizard of Earthsea', shelfId: 'want-to-read' },
  { id: 'book-2', title: 'Invisible Cities', shelfId: 'want-to-read' },
  { id: 'book-3', title: 'The Left Hand of Darkness', shelfId: 'want-to-read' },
  { id: 'book-4', title: 'Braiding Sweetgrass', shelfId: 'reading' },
  { id: 'book-5', title: 'The Overstory', shelfId: 'reading' },
  { id: 'book-6', title: 'Kindred', shelfId: 'done' },
  { id: 'book-7', title: 'Station Eleven', shelfId: 'done' },
]

/**
 * Returns demo seed books for the current session.
 * Replace this with an empty array when the app is ready for real entry flow.
 * @returns {Array<{id: string, title: string, shelfId: string}>}
 */
export function getSeedBooks() {
  return SEEDED_BOOKS
}
