import { Component } from '@angular/core';
import { TemplateFormComponent } from './components/template-form/template-form.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TemplateFormComponent, ReactiveFormComponent],
  template: `
    <header class="app-header">
      <div class="container">
        <h1>Day 32 &mdash; Angular Forms</h1>
        <p>Template-Driven Forms &bull; Reactive Forms &bull; Validators &bull; Spring Boot REST Submission</p>
      </div>
    </header>

    <main class="container">
      <div class="tabs">
        <button type="button" [class.active]="activeTab === 'reactive'" (click)="activeTab = 'reactive'">
          Reactive Form
        </button>
        <button type="button" [class.active]="activeTab === 'template'" (click)="activeTab = 'template'">
          Template-Driven Form
        </button>
      </div>

      @if (activeTab === 'reactive') {
        <app-reactive-form />
      } @else {
        <app-template-form />
      }
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #0d9488, #115e59);
      color: #fff;
      padding: 0.5rem 0;
    }
    h1 { margin: 0; font-size: 1.4rem; }
    p { margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.95rem; }
    .tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    .tabs button {
      background: #fff;
      color: #0f766e;
      border: 1px solid #0d9488;
    }
    .tabs button.active {
      background: #0d9488;
      color: #fff;
    }
  `]
})
export class AppComponent {
  activeTab: 'reactive' | 'template' = 'reactive';
}
