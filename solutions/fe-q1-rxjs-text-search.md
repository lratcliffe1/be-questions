# FE Q1 - RxJS Text Search API

## What I changed

- Replaced placeholder template list item with real rendering using `*ngFor="let result of results$ | async"` to subscribe and unsubscribe to observable.
- Added inline error UI: `*ngIf="errorMessage$ | async as errorMessage"`.
- Converted the control to `new FormControl('', { nonNullable: true })`.
- Implemented a full reactive pipeline:
  - `startWith` initial control value
  - `trim()` normalization
  - case-insensitive `distinctUntilChanged`
  - empty-term fast path returning `{ results: [], errorMessage: null }` with no API call
  - `timer(300)` debounce for non-empty terms
  - `switchMap` to latest API request
  - `catchError` fallback to empty results + user-facing message
  - `shareReplay(1)` to share state across consumers
- Exposed `results$` and `errorMessage$` by projecting from shared `searchState$`.

## Why

- Implements all five required RxJS/API behaviors directly in one declarative stream.
- Prevents stale responses from older requests overwriting newer input.
- Keeps the component resilient by preserving stream continuity after failures.
