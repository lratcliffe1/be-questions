# FE Q3 - Angular Architectural Refactor

## What I changed

- Introduced `UserDashboardStore` (`@Injectable`) and moved API/state logic from the component into it.
- Store now owns reactive state with subjects/streams:
  - `users`, `loading`, `error`, `filterTerm`
  - derived `filteredUsers$` via `combineLatest + map`
- Replaced imperative `ngOnInit + interval(...).subscribe(...)` polling with a merged reactive trigger in the store:
  - initial load (`of(void 0)`)
  - periodic poll (`timer(10000, 10000)`)
  - manual refresh (`refreshSubject`)
  - all piped through `switchMap(fetchUsers)` and `takeUntilDestroyed`
- Refactored `UserDashboardComponent` to a thin container:
  - injects store
  - exposes `filteredUsers$`, `loading$`, `error$`
  - forwards actions (`refreshData`, `updateStatus`, `deleteUser`, `resetPassword`) to store
- Changed component change detection from `Default` to `OnPush` as all changes come from store.
- Replaced DOM event filter handler with reactive form control (`FormControl`) and value stream subscription.
- Moved template from inline `template` string to external `user-dashboard.component.html`.
- Added `providers: [UserDashboardStore]` on component for scoped state instance.

## Why

- Breaks the god-component responsibilities into clearer layers (view vs. state/data orchestration).
- Makes state transitions explicit and observable-driven instead of implicit mutation.
- Removes the previous unmanaged polling subscription leak risk.
- Improves maintainability.
