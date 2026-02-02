import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { DataService } from '../../shared/services/data.service';
import { Post } from '../../models/post.model';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  template: `
    <div class="container">
      <h1>Welcome to Community Help Desk Portal</h1>
      <p>Your one-stop solution for community service tickets and announcements.</p>

      <section class="latest-updates">
        <h2>Latest Updates</h2>
        <div *ngIf="latestPosts$ | async as posts; else loading">
          <div *ngIf="posts.length > 0; else noPosts">
            <div class="post-card" *ngFor="let post of posts">
              <h3>{{ post.title | uppercase }}</h3>
              <p>{{ post.body | truncate:100 }}</p>
              <small>Ticket #{{ post.id }}</small>
            </div>
          </div>
          <ng-template #noPosts>
            <p>No updates available.</p>
          </ng-template>
        </div>
        <ng-template #loading>
          <p>Loading latest updates...</p>
        </ng-template>
      </section>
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
      margin-bottom: 10px;
    }

    .latest-updates {
      margin-top: 40px;
    }

    h2 {
      color: #34495e;
      border-bottom: 2px solid #3498db;
      padding-bottom: 10px;
    }

    .post-card {
      background: #f8f9fa;
      border-left: 4px solid #3498db;
      padding: 15px;
      margin: 15px 0;
      border-radius: 4px;
    }

    .post-card h3 {
      color: #2c3e50;
      margin: 0 0 10px 0;
      font-size: 1.1em;
    }

    .post-card p {
      color: #555;
      margin: 10px 0;
    }

    .post-card small {
      color: #7f8c8d;
    }
  `]
})
export class HomeComponent implements OnInit {
  latestPosts$!: Observable<Post[]>;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.latestPosts$ = this.dataService.getPosts().pipe(
      map(posts => posts.slice(0, 5))
    );
  }
}
