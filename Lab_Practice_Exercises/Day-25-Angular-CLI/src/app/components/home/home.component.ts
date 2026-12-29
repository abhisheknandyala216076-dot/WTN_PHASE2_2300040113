import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section id="home" class="card hero">
      <h2>Welcome to {{ courseName }}</h2>
      <p>
        This standalone Angular 18 application was structured using Angular CLI conventions.
        It demonstrates modular UI composition using <strong>Header</strong>, <strong>Home</strong>,
        <strong>Student</strong>, and <strong>Footer</strong> components.
      </p>
      <div class="highlights">
        <div class="highlight-box">
          <strong>Standalone Architecture</strong>
          <span>No NgModule boilerplate required</span>
        </div>
        <div class="highlight-box">
          <strong>Angular CLI</strong>
          <span>Built with <code>&#64;angular-devkit/build-angular</code></span>
        </div>
        <div class="highlight-box">
          <strong>TypeScript 5.5</strong>
          <span>Strict type checking enabled</span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero h2 {
      margin-top: 0;
      color: #9c0022;
    }
    .highlights {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .highlight-box {
      background: #f8fafc;
      border-left: 4px solid #dd0031;
      padding: 0.85rem 1rem;
      border-radius: 6px;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .highlight-box span {
      font-size: 0.9rem;
      color: #475569;
    }
  `]
})
export class HomeComponent {
  courseName = 'Student Angular Portal — Day 25';
}
