import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">Community Help Desk</div>
        <ul class="nav-links">
          <li>
            <a routerLink="/home" routerLinkActive="active">Home</a>
          </li>
          <li>
            <a routerLink="/about" routerLinkActive="active">About</a>
          </li>
          <li>
            <a routerLink="/services" routerLinkActive="active">Services</a>
          </li>
          <li>
            <a routerLink="/contact" routerLinkActive="active">Contact</a>
          </li>
        </ul>
      </div>
    </nav>

    <main>
      <router-outlet></router-outlet>
    </main>

    <footer>
      <p>&copy; 2025 Community Help Desk Portal. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .navbar {
      background: #2c3e50;
      color: white;
      padding: 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
    }

    .logo {
      font-size: 1.5em;
      font-weight: bold;
      padding: 15px 0;
    }

    .nav-links {
      list-style: none;
      display: flex;
      gap: 0;
      margin: 0;
      padding: 0;
    }

    .nav-links li {
      margin: 0;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 20px 20px;
      display: block;
      transition: background 0.2s;
    }

    .nav-links a:hover {
      background: #34495e;
    }

    .nav-links a.active {
      background: #3498db;
    }

    main {
      flex: 1;
      background: #ecf0f1;
      padding: 20px 0;
    }

    footer {
      background: #2c3e50;
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: auto;
    }

    footer p {
      margin: 0;
    }
  `]
})
export class AppComponent {
  title = 'community-help-desk';
}
