# BE Q1 - Password Validator Refactor

## What I changed

- Replaced the old `IPasswordValidator` singleton class (interface?) with a static `PasswordValidator` utility class.
- Static as no state or dependencies, pure function, simpler.
- Deleted the legacy implementation. Bugs (length check direction, digit check using `char.IsLower`, and loop flags being reset incorrectly).
- Implemented `ValidatePassword(string? password)` with:
  - allow for null strings
  - early guard for `null`/empty and length `< 8`
  - one-pass character scan using `hasUppercase`, `hasLowercase`, and `hasDigit`
  - early success return when all three flags are true
- Introduced `MinimumPasswordLength` constant (`8`) to remove magic number usage.

## Why

- Fixes the underlying correctness issues in the original class, not just style.
- Makes null input safe and deterministic.
- Simplifies the algorithm to a clear, testable, single-pass implementation.
