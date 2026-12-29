import { Component } from '@angular/core';
import { ParentComponent } from './components/parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `
    <header class="app-header">
      <div class="container">
        <h1>Day 28 &mdash; Nested Components &amp; Communication</h1>
        <p>&#64;Input() &bull; &#64;Output() &amp; EventEmitter &bull; Reusable StudentCardComponent</p>
      </div>
    </header>
    <main class="container">
      <app-parent />
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #6d28d9, #4c1d95);
      color: #fff;
      padding: 0.5rem 0;
    }
    h1 { margin: 0; font-size: 1.4rem; }
    p { margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.95rem; }
  `]
})
export class AppComponent {}
