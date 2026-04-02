import { Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { catchError, distinctUntilChanged, map, Observable, of, shareReplay, startWith, switchMap, timer } from "rxjs";
import { SearchService } from "./search.service";

@Component({
	selector: "app-rxjs-text-search",
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule],
	template: `
		<input [formControl]="searchControl" placeholder="Search..." />
		<p *ngIf="errorMessage$ | async as errorMessage">{{ errorMessage }}</p>

		<ul>
			<li *ngFor="let result of results$ | async">{{ result }}</li>
		</ul>
	`,
})
export class RxjsTextSearchComponent {
	// searchApi(term: string): Observable<string[]>
	private searchService = inject(SearchService);

	searchControl = new FormControl("", { nonNullable: true });

	private searchState$: Observable<{ results: string[]; errorMessage: string | null }> = this.searchControl.valueChanges.pipe(
		startWith(this.searchControl.value),
		map((value) => value.trim()),
		distinctUntilChanged((previous, current) => previous.toLowerCase() === current.toLowerCase()),
		switchMap((term) => {
			if (term === "") {
				return of({ results: [], errorMessage: null });
			}

			return timer(300).pipe(
				switchMap(() => this.searchService.searchApi(term)),
				map((results) => ({ results, errorMessage: null })),
				catchError(() => of({ results: [], errorMessage: "Search failed. Please try again." })),
			);
		}),
		shareReplay({ bufferSize: 1, refCount: true }),
	);

	results$: Observable<string[]> = this.searchState$.pipe(map(({ results }) => results));

	errorMessage$: Observable<string | null> = this.searchState$.pipe(map(({ errorMessage }) => errorMessage));
}
