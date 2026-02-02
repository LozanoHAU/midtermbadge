import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError, shareReplay } from 'rxjs/operators';
import { Post } from '../../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  private cache$?: Observable<Post[]>;

  constructor(private http: HttpClient) {}

  getPosts(): Observable<Post[]> {
    if (!this.cache$) {
      this.cache$ = this.http.get<Post[]>(this.apiUrl).pipe(
        tap(posts => console.log('Posts fetched from API:', posts.length)),
        catchError(error => {
          console.error('Error fetching posts:', error);
          return of([]);
        }),
        shareReplay(1)
      );
    }
    return this.cache$;
  }
}
