# Design brief

## 1. Aesthetic direction
The "skeuomorphic mahogany library" direction should feel like a polished reading room translated into a fast web app: warm, tactile, orderly, and quietly substantial. Use wood, paper, brass, and cloth-bound-book cues as surface language, but keep the layout functional, compact, and easy to scan. The app should feel curated, not ornamental.

## 2. Visual language

Typography:
- Use a readable serif for titles and shelf labels, with a practical sans-serif for form controls, metadata, and actions.
- Keep headings restrained and library-like: medium weight, generous line height, no oversized hero type.
- Book titles should be strong enough to scan, with clear hierarchy between shelf names, counts, and controls.

Color:
- Base the palette on deep mahogany, warm paper, muted brass, oxblood, library green, and ink.
- Primary surfaces should use warm paper or vellum tones so the UI does not become too dark or brown-heavy.
- Use mahogany for framing, primary navigation, and selected states; brass for small highlights; library green or oxblood for secondary accents.
- Error states should use clear red-brown tones with high contrast, not subtle decorative color.

Space:
- Mobile should feel compact but not cramped, like neatly arranged catalog cards.
- Desktop can breathe more, with shelves and summary areas arranged like a reading desk.
- Repeated book rows need consistent spacing so sorting changes do not feel jumpy.

Shape:
- Corners should be modest, generally 4px to 8px.
- Use thin borders, inset shadows, bevel-like highlights, and layered paper surfaces to suggest tactility.
- Avoid soft pill-heavy shapes; controls should feel like labels, tabs, or small brass-backed buttons.

Graphic character:
- Shelf previews can evoke rows of book spines through color blocks, shadows, and vertical rhythm.
- Cards and panels may use subtle paper grain, leather-like depth, or wood-toned framing, but never at the expense of text contrast.
- Icons should be simple and familiar when used, with tactile hover and focus states.

## 3. Interaction model
Main view (01): The user lands on a complete reading-room overview with three shelves and a progress summary visible without extra explanation. The Add Book action should feel prominent but calm, like opening a catalog drawer. Shelf previews invite browsing, while the route into an individual shelf feels direct and clearly labeled.

Add book view (02): The form should feel focused and ceremonial in a small way, like entering a title into a personal catalog. Validation feedback should appear close to the field and feel firm, not alarming, with clear states for empty title, duplicate title, and the 100-book limit. Successful add should keep momentum by clearing the title field while leaving the user oriented.

Individual shelf view (03): This view should feel like pulling one shelf into full view. Moving a book should be deliberate and low-friction, with the destination shelf easy to identify. Deleting should require a clear confirmation moment, and canceling should feel uneventful.

## 4. Motion personality
Motion should be measured, tactile, and brief: quick fades, small lifts, slight inset-to-raised transitions, and smooth shelf changes. Avoid theatrical page transitions or anything that makes the app feel slow. The nicest motion moments are adding a book, changing a shelf, and opening the delete confirmation.

Respect reduced-motion preferences by removing transforms and using instant state changes with simple opacity changes only when appropriate.

## 5. Key states to design for
Empty: Empty shelves should feel intentional, with a quiet note and a clear path to add a book.

Error: Form errors should be precise and close to the input. Duplicate, empty, and max-limit states must be visually distinct from regular helper text.

Success: After adding a book, the cleared form and updated counts should provide confirmation. A small, non-blocking success note is acceptable if it does not slow repeated entry.

Achieved: The Done shelf and progress summary should make completed books feel satisfying without gamifying the app.

Disabled: Submit should be disabled only when the form cannot be submitted, with enough contrast to remain readable.

Confirmation: Delete confirmation must clearly distinguish the destructive action from cancel, with cancel visually easier to choose by accident.

Loading: No loading state is needed for the MVP because all state is client-side and in-memory.

## 6. Accessibility direction
- Maintain WCAG 2.1 AA contrast across paper, wood, brass, and red-brown treatments.
- Every action must be keyboard reachable, including shelf navigation, move controls, delete, confirm, and cancel.
- Focus states should be highly visible and not rely on color alone; use an outline or strong inset ring that fits the tactile aesthetic.
- Form fields need visible labels, not placeholder-only labels.
- Delete confirmation should be announced clearly through semantic dialog or equivalent accessible structure.
- Do not rely on book-spine color or decorative treatment to communicate shelf state; labels and counts must carry meaning.
- Respect reduced-motion preferences as described in motion personality.

## 7. Responsive approach
Mobile first:
- Stack the progress summary, add action, and shelf previews in a single column.
- Shelf previews can scroll horizontally within their own area, but primary navigation and actions must remain visible and reachable.
- Individual shelf rows should prioritize title first, then move and delete actions without squeezing text.

Tablet:
- Use a two-column rhythm where the summary and add action can sit beside shelf content if space allows.
- Shelf previews should show more book items before scrolling.

Desktop:
- Arrange the three shelves as a balanced reading-room overview, with the summary positioned as a stable dashboard element.
- Individual shelf view can use wider rows with actions aligned consistently to support scanning.
- Keep the maximum content width controlled so the library aesthetic feels composed rather than stretched.
