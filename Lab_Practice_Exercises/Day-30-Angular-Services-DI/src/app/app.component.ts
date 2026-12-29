import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <header class="app-header">
      <div class="container">
        <h1>Day 30 &mdash; Angular Services &amp; Dependency Injection</h1>
        <p>StudentService (<code>providedIn: 'root'</code>) &bull; Full in-memory CRUD via DI</p>
      </div>
    </header>
    <main class="container">
      <app-student />
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #2563eb, #1e40af);
      color: #fff;
      padding: 0.5rem 0;
    }
    h1 { margin: 0; font-size: 1.4rem; }
    p { margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.95rem; }
  `]
})
export class AppComponent {}
