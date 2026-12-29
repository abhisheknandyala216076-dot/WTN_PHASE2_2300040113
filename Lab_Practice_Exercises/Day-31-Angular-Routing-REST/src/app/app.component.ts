import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="app-header">
      <div class="container header-inner">
        <h1>Day 31 &mdash; Routing &amp; REST API</h1>
        <nav class="nav" aria-label="Main navigation">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/students" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Students</a>
          <a routerLink="/add-student" routerLinkActive="active">Add Student</a>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #4f46e5, #3730a3);
      color: #fff;
    }
    .header-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding-top: 0.9rem;
      padding-bottom: 0.9rem;
    }
    h1 { margin: 0; font-size: 1.3rem; }
    .nav { display: flex; gap: 0.6rem; }
    .nav a {
      color: #e0e7ff;
      text-decoration: none;
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
      font-weight: 600;
    }
    .nav a.active {
      background: rgba(255, 255, 255, 0.22);
      color: #fff;
    }
  `]
})
export class AppComponent {}
