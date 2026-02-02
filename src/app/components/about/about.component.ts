import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>{{ pageTitle | uppercase }}</h1>

      <section class="about-content">
        <p class="date-info">
          Page last updated: {{ currentDate | date:'fullDate' }} at {{ currentDate | date:'shortTime' }}
        </p>

        <h2>Our Mission</h2>
        <p>
          The Community Help Desk Portal is designed to streamline service requests
          and announcements within our community. We provide a centralized platform
          for tracking tickets, sharing updates, and connecting with our support team.
        </p>

        <h2>Features</h2>
        <ul>
          <li>Real-time service ticket tracking</li>
          <li>Community announcements and updates</li>
          <li>Advanced search and filtering capabilities</li>
          <li>Easy-to-use contact form</li>
        </ul>

        <h2>Contact Us</h2>
        <p>
          For more information or to submit a service request, please visit our
          <a routerLink="/contact">Contact page</a>.
        </p>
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
      margin-bottom: 20px;
    }

    .about-content {
      background: #fff;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .date-info {
      color: #7f8c8d;
      font-style: italic;
      margin-bottom: 30px;
      padding: 10px;
      background: #ecf0f1;
      border-radius: 4px;
    }

    h2 {
      color: #34495e;
      margin-top: 30px;
      margin-bottom: 15px;
    }

    p {
      line-height: 1.6;
      color: #555;
    }

    ul {
      line-height: 2;
      color: #555;
    }

    a {
      color: #3498db;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }
  `]
})
export class AboutComponent {
  pageTitle = 'about us';
  currentDate = new Date();
}
