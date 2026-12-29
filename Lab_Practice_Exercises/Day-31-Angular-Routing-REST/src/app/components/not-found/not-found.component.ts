import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card not-found">
      <h2>404 &mdash; Page Not Found</h2>
      <p>The route you requested does not exist. Handled by the wildcard (<code>**</code>) fallback route.</p>
      <a routerLink="/home" class="btn">Return Home</a>
    </section>
  `,
  styles: [`
    .not-found { text-align: center; padding: 2.5rem 1.5rem; }
    h2 { margin-top: 0; color: #b91c1c; }
  `]
})
export class NotFoundComponent {}
