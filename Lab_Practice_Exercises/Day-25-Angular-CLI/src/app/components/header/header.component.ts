import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand">
          <span class="badge">NG 18</span>
          <h1>{{ appTitle }}</h1>
        </div>
        <nav class="nav-links" aria-label="Primary">
          <a href="#home">Home</a>
          <a href="#students">Students</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .site-header {
      background: linear-gradient(135deg, #dd0031, #9c0022);
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }
    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 0.9rem;
      padding-bottom: 0.9rem;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      font-weight: 700;
      font-size: 0.8rem;
    }
    h1 {
      margin: 0;
      font-size: 1.25rem;
    }
    .nav-links {
      display: flex;
      gap: 1.25rem;
    }
    .nav-links a {
      color: #ffffff;
      text-decoration: none;
      font-weight: 500;
    }
    .nav-links a:hover {
      text-decoration: underline;
    }
  `]
})
export class HeaderComponent {
  appTitle = 'Student Angular App';
}
