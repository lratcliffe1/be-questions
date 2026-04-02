import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private mockData = [
    'Angular',
    'React',
    'Vue',
    'Svelte',
    'RxJS',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express',
    'NestJS',
    'Tailwind CSS',
    'Bootstrap',
    'Vite',
    'Webpack',
    'Next.js'
  ];

  searchApi(term: string): Observable<string[]> {
    console.log(`API called with term: "${term}"`);
    const results = this.mockData.filter(item => 
      item.toLowerCase().includes(term.toLowerCase())
    );
    // Simulate network latency
    return of(results).pipe(delay(500));
  }
}
