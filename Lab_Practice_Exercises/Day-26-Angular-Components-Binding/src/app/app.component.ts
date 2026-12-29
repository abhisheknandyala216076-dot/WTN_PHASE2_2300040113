import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <header class="app-header">
      <div class="container">
        <h1>Day 26 &mdash; Angular Components &amp; Data Binding</h1>
        <p>Interpolation &bull; Property Binding &bull; Event Binding &bull; Two-Way Binding (ngModel)</p>
      </div>
    </header>
    <main class="container">
      <app-student />
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
      color: #fff;
      padding: 0.5rem 0;
    }
    h1 { margin: 0; font-size: 1.4rem; }
    p { margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.95rem; }
  `]
})
export class AppComponent {}
