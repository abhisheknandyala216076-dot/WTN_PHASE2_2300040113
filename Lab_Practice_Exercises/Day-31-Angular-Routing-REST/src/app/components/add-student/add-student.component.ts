import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="card form-card">
      <h2>Add Student (POST <code>/api/students</code>)</h2>

      @if (errorMessage) {
        <div class="state-error" style="margin-bottom: 1rem;">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      }

      <form class="form" (ngSubmit)="submit()">
        <label>
          Full Name
          <input name="name" [(ngModel)]="student.name" required placeholder="e.g., Ananya Kulkarni" />
        </label>
        <label>
          Email
          <input name="email" type="email" [(ngModel)]="student.email" required placeholder="ananya@example.edu" />
        </label>
        <label>
          Department
          <select name="department" [(ngModel)]="student.department">
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>
        </label>
        <label>
          Marks (0&ndash;100)
          <input name="marks" type="number" min="0" max="100" [(ngModel)]="student.marks" required />
        </label>
        <div class="btn-row">
          <button type="submit" class="btn" [disabled]="submitting">
            {{ submitting ? 'Saving...' : 'Save Student' }}
          </button>
          <a routerLink="/students" class="btn secondary">Cancel</a>
        </div>
      </form>
    </section>
  `,
  styles: [`
    .form-card { max-width: 520px; }
    h2 { margin-top: 0; }
    .form { display: grid; gap: 0.85rem; }
    label { display: flex; flex-direction: column; gap: 0.3rem; font-weight: 600; font-size: 0.92rem; }
    .btn-row { display: flex; gap: 0.6rem; margin-top: 0.4rem; }
  `]
})
export class AddStudentComponent {
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  student: Student = {
    name: '',
    email: '',
    department: 'CSE',
    marks: 80
  };
  submitting = false;
  errorMessage = '';

  submit(): void {
    if (!this.student.name.trim() || !this.student.email.trim()) {
      this.errorMessage = 'Please provide both name and email.';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    this.studentService.addStudent(this.student).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/students']);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.submitting = false;
      }
    });
  }
}
