import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentLifecycleComponent } from './components/student-lifecycle/student-lifecycle.component';
import { LifecycleLoggerService } from './services/lifecycle-logger.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, StudentLifecycleComponent],
  template: `
    <header class="app-header">
      <div class="container">
        <h1>Day 29 &mdash; Angular Lifecycle Methods</h1>
        <p>All 8 lifecycle hooks logged to DevTools Console and the on-screen panel</p>
      </div>
    </header>

    <main class="container">
      <section class="card controls">
        <div class="control-item">
          <label for="deptFilter">Change &#64;Input() Department:</label>
          <select id="deptFilter" [(ngModel)]="selectedDepartment">
            <option value="ALL">ALL</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
          </select>
        </div>

        <div class="btn-group">
          <button type="button" [class.danger]="isChildMounted" (click)="toggleChild()">
            {{ isChildMounted ? 'Destroy Child Component' : 'Mount Child Component' }}
          </button>
          <button type="button" class="secondary" (click)="showLogPanel = !showLogPanel">
            {{ showLogPanel ? 'Hide Log Panel' : 'Show Log Panel' }}
          </button>
          <button type="button" class="secondary" (click)="logger.clear()">
            Clear Logs
          </button>
        </div>
      </section>

      @if (isChildMounted) {
        <app-student-lifecycle [departmentFilter]="selectedDepartment">
          <span #projectedBadge class="projected-pill">Projected Content</span>
        </app-student-lifecycle>
      } @else {
        <section class="card destroyed-box">
          <p><strong>Child component is destroyed.</strong> Check the logs below (and browser console) for <code>ngOnDestroy</code> cleanup.</p>
        </section>
      }

      @if (showLogPanel) {
        <section class="card log-panel">
          <div class="log-header">
            <h2>Lifecycle Execution Log (Newest First)</h2>
            <span class="count">{{ logger.logs.length }} entries</span>
          </div>
          @if (logger.logs.length > 0) {
            <div class="log-list">
              @for (entry of logger.logs; track entry.seq) {
                <div class="log-row">
                  <span class="seq">#{{ entry.seq }}</span>
                  <span class="time">{{ entry.timestamp }}</span>
                  <span class="hook" [attr.data-hook]="entry.hook">{{ entry.hook }}</span>
                  <span class="detail">{{ entry.detail }}</span>
                </div>
              }
            </div>
          } @else {
            <p class="empty">No logs yet.</p>
          }
        </section>
      }
    </main>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #0369a1, #0c4a6e);
      color: #fff;
      padding: 0.5rem 0;
    }
    .app-header h1 { margin: 0; font-size: 1.4rem; }
    .app-header p { margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.95rem; }
    .controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .control-item { display: flex; align-items: center; gap: 0.6rem; font-weight: 600; }
    select { padding: 0.45rem 0.7rem; border: 1px solid #cbd5e1; border-radius: 6px; }
    .btn-group { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .projected-pill {
      background: #fef3c7;
      color: #92400e;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .destroyed-box {
      border-left: 5px solid #dc2626;
      background: #fef2f2;
      color: #991b1b;
    }
    .log-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }
    .log-header h2 { margin: 0; font-size: 1.1rem; }
    .count { font-size: 0.85rem; color: #64748b; font-weight: 600; }
    .log-list {
      max-height: 360px;
      overflow-y: auto;
      font-family: Consolas, monospace;
      font-size: 0.84rem;
      background: #0f172a;
      color: #e2e8f0;
      border-radius: 8px;
      padding: 0.5rem;
    }
    .log-row {
      display: grid;
      grid-template-columns: 44px 92px 190px 1fr;
      gap: 0.5rem;
      padding: 0.3rem 0.4rem;
      border-bottom: 1px solid #1e293b;
    }
    .seq { color: #94a3b8; }
    .time { color: #cbd5e1; }
    .hook { color: #38bdf8; font-weight: 700; }
    .hook[data-hook='ngOnInit'] { color: #4ade80; }
    .hook[data-hook='ngOnChanges'] { color: #facc15; }
    .hook[data-hook='ngOnDestroy'] { color: #f87171; }
    .detail { color: #f1f5f9; }
    .empty { color: #64748b; margin: 0; }
  `]
})
export class AppComponent {
  selectedDepartment = 'ALL';
  isChildMounted = true;
  showLogPanel = true;

  constructor(public readonly logger: LifecycleLoggerService) {}

  toggleChild(): void {
    this.isChildMounted = !this.isChildMounted;
  }
}
