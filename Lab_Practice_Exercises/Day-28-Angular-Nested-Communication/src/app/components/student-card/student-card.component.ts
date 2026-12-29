import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <article class="card student-card" [class.selected]="isSelected">
      <div class="card-top">
        <div>
          <h3>{{ student.name }}</h3>
          <span class="roll">{{ student.rollNumber }} &middot; {{ student.department }}</span>
        </div>
        <button
          type="button"
          class="star-btn"
          [class.starred]="student.starred"
          (click)="onToggleStar()"
          [title]="student.starred ? 'Remove bookmark' : 'Bookmark student'"
        >
          {{ student.starred ? '★' : '☆' }}
        </button>
      </div>
      <p class="meta">Email: {{ student.email }}</p>
      <p class="meta">Semester: {{ student.semester }} &middot; Marks: <strong>{{ student.marks }}/100</strong></p>
      <button type="button" class="select-btn" (click)="onSelect()">
        {{ isSelected ? 'Selected ✓' : 'View Details' }}
      </button>
    </article>
  `,
  styles: [`
    .student-card {
      border: 2px solid transparent;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .student-card:hover {
      transform: translateY(-2px);
    }
    .student-card.selected {
      border-color: #6d28d9;
      background: #faf5ff;
    }
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.5rem;
    }
    h3 { margin: 0; font-size: 1.05rem; }
    .roll { font-size: 0.85rem; color: #64748b; }
    .meta { margin: 0.4rem 0; font-size: 0.9rem; color: #334155; }
    .star-btn {
      background: transparent;
      border: none;
      font-size: 1.35rem;
      cursor: pointer;
      color: #94a3b8;
      padding: 0;
    }
    .star-btn.starred { color: #eab308; }
    .select-btn {
      margin-top: 0.5rem;
      width: 100%;
      padding: 0.5rem;
      border: none;
      border-radius: 8px;
      background: #6d28d9;
      color: #fff;
      font-weight: 600;
      cursor: pointer;
    }
    .student-card.selected .select-btn {
      background: #4c1d95;
    }
  `]
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;

  @Output() studentSelected = new EventEmitter<Student>();
  @Output() starToggled = new EventEmitter<number>();

  onSelect(): void {
    this.studentSelected.emit(this.student);
  }

  onToggleStar(): void {
    this.starToggled.emit(this.student.id);
  }
}
