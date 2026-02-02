import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>Contact Us</h1>

      <div class="contact-content">
        <div class="contact-form">
          <h2>Send us a message</h2>

          <form>
            <div class="form-group">
              <label for="name">Name:</label>
              <input
                type="text"
                id="name"
                [(ngModel)]="formData.name"
                name="name"
                placeholder="Enter your name"
              />
            </div>

            <div class="form-group">
              <label for="email">Email:</label>
              <input
                type="email"
                id="email"
                [(ngModel)]="formData.email"
                name="email"
                placeholder="Enter your email"
              />
            </div>

            <div class="form-group">
              <label for="subject">Subject:</label>
              <input
                type="text"
                id="subject"
                [(ngModel)]="formData.subject"
                name="subject"
                placeholder="Enter subject"
              />
            </div>

            <div class="form-group">
              <label for="message">Message:</label>
              <textarea
                id="message"
                [(ngModel)]="formData.message"
                name="message"
                rows="6"
                placeholder="Enter your message"
              ></textarea>
            </div>

            <button type="button" (click)="onSubmit()" class="submit-btn">
              Submit
            </button>
          </form>
        </div>

        <div class="form-preview" *ngIf="showPreview">
          <h2>Form Preview</h2>
          <div class="preview-content">
            <p><strong>Name:</strong> {{ formData.name | uppercase }}</p>
            <p><strong>Email:</strong> {{ formData.email }}</p>
            <p><strong>Subject:</strong> {{ formData.subject }}</p>
            <p><strong>Message:</strong> {{ formData.message | slice:0:100 }}{{ formData.message.length > 100 ? '...' : '' }}</p>
            <p class="timestamp"><strong>Submitted:</strong> {{ submittedDate | date:'medium' }}</p>
          </div>
        </div>
      </div>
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
      margin-bottom: 30px;
    }

    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }

    @media (max-width: 768px) {
      .contact-content {
        grid-template-columns: 1fr;
      }
    }

    .contact-form, .form-preview {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h2 {
      color: #34495e;
      margin-bottom: 20px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      color: #555;
      font-weight: 500;
    }

    input, textarea {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
    }

    input:focus, textarea:focus {
      outline: none;
      border-color: #3498db;
    }

    .submit-btn {
      width: 100%;
      padding: 12px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .submit-btn:hover {
      background: #2980b9;
    }

    .preview-content {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 4px;
      border-left: 4px solid #3498db;
    }

    .preview-content p {
      margin: 10px 0;
      color: #555;
    }

    .preview-content strong {
      color: #2c3e50;
    }

    .timestamp {
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid #ddd;
      font-size: 0.9em;
      color: #7f8c8d;
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  showPreview = false;
  submittedDate: Date = new Date();

  onSubmit(): void {
    this.submittedDate = new Date();
    this.showPreview = true;
  }
}
