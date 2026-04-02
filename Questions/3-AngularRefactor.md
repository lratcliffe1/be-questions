# Task: Angular Architectural Refactoring

## The Problem
The provided `UserDashboardComponent` is a "God Component". It handles data fetching, business logic, filtering, and multiple UI states in a single, monolithic file. 

While it currently "works", it is difficult to test, impossible to reuse parts of the UI, and relies on imperative side effects that make the state hard to track.

## Your Task
Refactor this feature to meet professional Angular standards. You should improve the architecture without changing the existing functionality.

### Key Goals:
1.  **Architecture**: Refactor for better separation of concerns and improved reusability.
2.  **State Management**: Transition from imperative logic to declarative data patterns.
3.  **Memory Management**: Identify and resolve any potential resource leaks.
4.  **Maintainability**: Ensure the code is robust, readable, and follows modern Angular standards.

## Source
- [user-dashboard.component.ts](../Frontend/src/tasks/3-AngularRefactor/user-dashboard.component.ts)
- [user.model.ts](../Frontend/src/tasks/3-AngularRefactor/user.model.ts)
