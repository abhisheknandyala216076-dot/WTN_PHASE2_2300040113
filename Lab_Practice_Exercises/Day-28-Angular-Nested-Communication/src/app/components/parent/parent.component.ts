import { Component } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentCardComponent } from '../student-card/student-card.component';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [StudentCardComponent, ChildComponent],
  template: `
    <section>
      <div class="card parent-banner">
        <div>
          <h2>ParentComponent &mdash; Student Directory</h2>
          <p>
            Passes each student down via <code>[student]</code> (&#64;Input) and listens to
            <code>(studentSelected)</code> / <code>(starToggled)</code> (&#64;Output).
          </p>
        </div>
        <div class="stats">
          <span>Total: <strong>{{ students.length }}</strong></span>
          <span>Starred: <strong>{{ starredCount }}</strong></span>
        </div>
      </div>

      @if (parentMessage) {
        <div class="toast">
          <strong>Message received from ChildComponent:</strong> {{ parentMessage }}
        </div>
      }

      <div class="card-grid">
        @for (student of students; track student.id) {
          <app-student-card
            [student]="student"
            [isSelected]="selectedStudent?.id === student.id"
            (studentSelected)="handleStudentSelected($event)"
            (starToggled)="handleStarToggle($event)"
          />
        }
      </div>

      <app-child
        [student]="selectedStudent"
        (notifyParent)="handleChildMessage($event)"
        (clearSelection)="handleClearSelection()"
      />
    </section>
  `,
  styles: [`
    .parent-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .parent-banner h2 { margin: 0 0 0.25rem; font-size: 1.2rem; }
    .parent-banner p { margin: 0; color: #475569; font-size: 0.92rem; }
    .stats { display: flex; gap: 1rem; font-size: 0.95rem; }
    .toast {
      background: #dcfce7;
      border-left: 4px solid #16a34a;
      color: #14532d;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }
  `]
})
export class ParentComponent {
  students: Student[] = [
    { id: 1, name: 'Aarav Sharma', rollNumber: 'CS2401', department: 'CSE', email: 'aarav@example.edu', marks: 92, semester: 6, starred: true },
    { id: 2, name: 'Priya Nair', rollNumber: 'EC2402', department: 'ECE', email: 'priya@example.edu', marks: 85, semester: 6, starred: false },
    { id: 3, name: 'Rohan Verma', rollNumber: 'IT2403', department: 'IT', email: 'rohan@example.edu', marks: 78, semester: 4, starred: false },
    { id: 4, name: 'Sneha Reddy', rollNumber: 'CS2404', department: 'CSE', email: 'sneha@example.edu', marks: 96, semester: 8, starred: true }
  ];

  selectedStudent: Student | null = this.students[0];
  parentMessage = '';

  get starredCount(): number {
    return this.students.filter((s) => s.starred).length;
  }

  handleStudentSelected(student: Student): void {
    this.selectedStudent = student;
    this.parentMessage = `Parent updated selection to ${student.name} (${student.rollNumber}).`;
  }

  handleStarToggle(studentId: number): void {
    this.students = this.students.map((s) =>
      s.id === studentId ? { ...s, starred: !s.starred } : s
    );
    if (this.selectedStudent?.id === studentId) {
      this.selectedStudent = this.students.find((s) => s.id === studentId) ?? null;
    }
  }

  handleChildMessage(message: string): void {
    this.parentMessage = message;
  }

  handleClearSelection(): void {
    this.selectedStudent = null;
    this.parentMessage = 'Selection cleared by ChildComponent.';
  }
}
