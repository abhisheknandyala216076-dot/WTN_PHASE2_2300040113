import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <section class="card child-panel">
      <div class="badge">ChildComponent (&#64;Input / &#64;Output)</div>
      @if (student) {
        <h2>{{ student.name }}</h2>
        <div class="detail-grid">
          <div><strong>ID:</strong> {{ student.id }}</div>
          <div><strong>Roll No:</strong> {{ student.rollNumber }}</div>
          <div><strong>Department:</strong> {{ student.department }}</div>
          <div><strong>Semester:</strong> {{ student.semester }}</div>
          <div><strong>Email:</strong> {{ student.email }}</div>
          <div><strong>Marks:</strong> {{ student.marks }}/100 ({{ getGrade(student.marks) }})</div>
        </div>
        <div class="actions">
          <button type="button" class="primary" (click)="sendBackToParent()">
            Send Summary to Parent
          </button>
          <button type="button" class="secondary" (click)="clearSelection.emit()">
            Clear Selection
          </button>
        </div>
      } @else {
        <p class="empty">Select any <code>StudentCardComponent</code> above to inspect it in <code>ChildComponent</code>.</p>
      }
    </section>
  `,
  styles: [`
    .child-panel {
      border-left: 5px solid #6d28d9;
      margin-top: 1.25rem;
    }
    .badge {
      display: inline-block;
      background: #ede9fe;
      color: #5b21b6;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      margin-bottom: 0.5rem;
    }
    h2 { margin: 0.25rem 0 0.75rem; }
    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.55rem;
      margin-bottom: 1rem;
    }
    .actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    button {
      padding: 0.5rem 0.9rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .primary { background: #6d28d9; color: #fff; }
    .secondary { background: #e2e8f0; color: #1e293b; }
    .empty { color: #64748b; margin: 0.5rem 0 0; }
  `]
})
export class ChildComponent {
  @Input() student: Student | null = null;
  @Output() notifyParent = new EventEmitter<string>();
  @Output() clearSelection = new EventEmitter<void>();

  getGrade(marks: number): string {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    return 'D';
  }

  sendBackToParent(): void {
    if (!this.student) return;
    const msg = `Selected from Child -> ${this.student.name} (${this.student.rollNumber}, ${this.student.department}) with ${this.student.marks}/100.`;
    this.notifyParent.emit(msg);
  }
}
