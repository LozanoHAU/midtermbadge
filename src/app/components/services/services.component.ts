import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { DataService } from '../../shared/services/data.service';
import { Post } from '../../models/post.model';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  template: `
    <div class="container">
      <h1>Service Tickets & Announcements</h1>

      <div class="search-box">
        <input
          type="text"
          [(ngModel)]="searchTerm"
          (input)="onSearchChange()"
          placeholder="Search by title or content..."
          class="search-input"
        />
        <button (click)="clearSearch()" class="clear-btn">Clear</button>
      </div>

      <div *ngIf="filteredPosts$ | async as posts; else loading">
        <div *ngIf="!error; else errorBlock">
          <p class="results-count">Showing {{ posts.length }} tickets</p>

          <div class="posts-grid">
            <div class="post-item" *ngFor="let post of posts">
              <div class="post-header">
                <span class="post-id">Ticket #{{ post.id }}</span>
              </div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.body | truncate:150 }}</p>
            </div>
          </div>

          <div *ngIf="posts.length === 0" class="no-results">
            <p>No tickets found matching your search.</p>
          </div>
        </div>

        <ng-template #errorBlock>
          <div class="error-message">
            <p>{{ error }}</p>
            <button (click)="retry()">Retry</button>
          </div>
        </ng-template>
      </div>

      <ng-template #loading>
        <div class="loading">
          <p>Loading service tickets...</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 20px;
    }

    .search-box {
      margin: 20px 0;
      display: flex;
      gap: 10px;
    }

    .search-input {
      flex: 1;
      padding: 12px;
      border: 2px solid #ddd;
      border-radius: 4px;
      font-size: 16px;
    }

    .search-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .clear-btn {
      padding: 12px 24px;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .clear-btn:hover {
      background: #c0392b;
    }

    .results-count {
      color: #7f8c8d;
      margin: 10px 0;
    }

    .posts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .post-item {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .post-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .post-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .post-id {
      background: #3498db;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
    }

    .post-item h3 {
      color: #2c3e50;
      margin: 10px 0;
      font-size: 1.1em;
    }

    .post-item p {
      color: #555;
      line-height: 1.5;
    }

    .loading, .no-results {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
    }

    .error-message {
      background: #fee;
      border: 1px solid #e74c3c;
      padding: 20px;
      border-radius: 4px;
      text-align: center;
      margin: 20px 0;
    }

    .error-message p {
      color: #c0392b;
      margin-bottom: 10px;
    }

    .error-message button {
      padding: 10px 20px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .error-message button:hover {
      background: #2980b9;
    }
  `]
})
export class ServicesComponent implements OnInit {
  searchTerm = '';
  error: string | null = null;
  private searchSubject = new BehaviorSubject<string>('');
  filteredPosts$!: Observable<Post[]>;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.filteredPosts$ = combineLatest([
      this.dataService.getPosts(),
      this.searchSubject.asObservable()
    ]).pipe(
      map(([posts, searchTerm]) => {
        if (!searchTerm.trim()) {
          return posts;
        }
        const term = searchTerm.toLowerCase();
        return posts.filter(post =>
          post.title.toLowerCase().includes(term) ||
          post.body.toLowerCase().includes(term)
        );
      }),
      catchError(error => {
        this.error = 'Failed to load service tickets. Please try again.';
        return [];
      })
    );
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchSubject.next('');
  }

  retry(): void {
    this.error = null;
    window.location.reload();
  }
}
