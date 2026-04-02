# Task: RxJS Text Search API (RxJS & API Interop)

## The Problem
Build a search input that fetches data from a mock API. The implementation must be efficient and handle common asynchronous challenges.

## Provided Boilerplate
- A `FormControl` instance named `searchControl`.
- A mock API function `searchApi(term: string): Observable<string[]>` that simulates network latency.
- A basic UI component featuring a search input and a simple results list.

## Requirements

1.  **Input Delay**: Do not trigger a search on every keystroke. Wait for a **300ms** pause in typing before fetching data.
2.  **Redundant Search Prevention**: Do not call the search API if the search term has not changed.
3.  **Race Condition Handling**: Ensure that if a previous request is slow, it is discarded or cancelled when a new search begins. Only the results of the latest search should be displayed.
4.  **Empty State**: If the search box is cleared, the results should be cleared immediately. No API call should be made for an empty string.
5.  **Error Handling**: Gracefully handle API failures. If the search API fails, the application should not crash, and the results stream should remain active for subsequent searches.

## Source
- [rxjs-text-search.component.ts](../Frontend/src/tasks/1-RxjsTextSearchApi/rxjs-text-search.component.ts)
