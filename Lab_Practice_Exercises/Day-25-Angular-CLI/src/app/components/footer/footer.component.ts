import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container">
        <p>&copy; {{ currentYear }} Student Angular App &middot; Day 25: Angular Overview &amp; CLI</p>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background: #1e293b;
      color: #cbd5e1;
      text-align: center;
      font-size: 0.9rem;
    }
    p {
      margin: 0;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
