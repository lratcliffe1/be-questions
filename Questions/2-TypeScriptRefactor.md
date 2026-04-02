# Task: TypeScript Refactoring

## The Problem
The provided code processes a response from a 3rd-party API and maps it to our internal `User` model. 

The code is fragile, contains several logical bugs, and uses unsafe TypeScript patterns that bypass the compiler's protections.

## Your Task
Refactor the `transformResponse` function in `user-processor.ts` to be:
1.  **Correct**: Fix logical errors.
2.  **Type Safe**: Use modern, idiomatic TypeScript.
3.  **Robust**: Handle missing data.
4.  **Clean**: Reduce verbosity.

## Source
- [user-processor.ts](../Frontend/src/tasks/2-TypeScriptRefactor/user-processor.ts)
