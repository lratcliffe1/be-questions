import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { SearchService } from './search.service';

@Component({
  selector: 'app-rxjs-text-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <input [formControl]="searchControl" placeholder="Search...">

    <!-- TODO: Display results from search -->
    <ul>
      <li>Result item</li>
    </ul>
  `
})
export class RxjsTextSearchComponent {
  // searchApi(term: string): Observable<string[]>
  private searchService = inject(SearchService);
  
  searchControl = new FormControl('');

  constructor() {
    /** 
     * TODO: Implement search logic with following requirements:
     * 1. 300ms debounce
     * 2. Only search if term changed
     * 3. Handle race conditions (cancel previous)
     * 4. Clear results immediately if input empty (no API call)
     * 5. Handle API errors gracefully (don't kill stream)
     */
  }
}
