# FE Q2 - TypeScript Refactor (Third-Party User Mapping)

## What I changed

- Removed the old imperative loop (`for` + push) and replaced it with `users.flatMap(...)`.
- Removed unsafe patterns from the original implementation:
  - no `as ThirdPartyApiUser[]` as might not be ThirdPartyApiUser
  - no `!` non-null assertions as can be null
  - no `as any` as we want type safety
- Added early error guard: if `response.error` is present, return `[]`.
- Added safe default for missing payload: `const users = response.data ?? []`.
- Corrected mapping bugs from the original code:
  - `isAdmin` now checks `(user.roles ?? []).includes('admin')` (was incorrectly based on `names`)
  - output uses `secondName` (the `User` interface key), not `lastName`
- Normalized and validated required/optional fields:
  - trims `id`; drops record when id is empty
  - safely handles missing first/second name via `user.names ?? []`
  - trims optional `email`
- Used conditional spread for optional fields so absent values are omitted (compatible with `exactOptionalPropertyTypes`).

## Why

- Fixes runtime and logic issues while adding strict type-safety.
- Produces predictable UI-facing data from unpredictable third-party responses.
