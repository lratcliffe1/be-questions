# FE Q4 - Document History and Immutability

## What I changed

- Replaced constructor initialization from shallow copy (`{ ...initialState }`) to deep clone (`cloneState(initialState)`).
- Changed history capture in both mutating methods:
  - `updateTitle` now pushes `cloneState(currentState)` before changing title
  - `updateBlock` now pushes `cloneState(currentState)` before changing blocks
- Reworked state mutations to immutable assignments:
  - `updateTitle` creates a new state object
  - `updateBlock` creates a new `blocks` array with mapped block updates
- Fixed `getTopTags()` to avoid mutating source tags by sorting a copied array (`[...tags].sort().slice(0, 3)`).
- Implemented `previewTagAddition(newTag)` to return a new preview `DocumentState` with copied nested structures and appended tag.
- Added a private `cloneState` helper to consistently deep-copy `metadata.tags` and `blocks`.
- Left undo control flow intact but made it effective by ensuring history now contains true snapshots.

## Why

- Fixed all three reported mutation/undo bugs from the task header.
- Removed preview/read operation side effects on active document state.
- Makes history and state transitions deterministic.
